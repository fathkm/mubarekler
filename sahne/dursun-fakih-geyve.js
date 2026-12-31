// DURSUN FAKİH MAKAMI (Küre köyü tepesi, Söğüt): sıvalı kare gövde, pembe köşeler, yeşil kaş kemer kabartmaları, pul kiremitli kubbe.
// Dayanak: Commons'taki iki serbest fotoğraf (yol tarafındaki köşe ve uzaktan tepe). Yakın kamera 1 pikselin altında çözüldü; ölçek gövde eni 8 m kabul edilerek kuruldu.
// Cephe yönü uzak fotoğraftaki camiden, haritadaki yoldan ve kayıttaki izden: güney-güneydoğu. Arka iki yüz, giriş ve ek bölümün arkası görünmüyor: sade. İçi yok; ziyaret dışarıda biter.
// Yerel eksen: (0,0) yola bakan yüzün ortası, u sağa, d dışarı, h duvar dibinden metre.
import { rasgele, doku, tuval } from "./dokular.js";
import { cubuk } from "./hudayi.js";
import { takim } from "./tahir-zuhre-orgu.js";
import { ayikla, T_ } from "./fatma-hanim-ortak.js";
import { kar, PI, aralikAc, levhaM } from "./cimcime-ortak.js";
import { soMalzeme } from "./surici-orgu.js";
import { ot } from "./uc-kumbetler-orgu.js";
import { kufekiM } from "./pasa-ortak.js";
import { yonV } from "./dort-turbe-ortak.js";
import { Mt } from "./bursevi-hayrani-doku.js";
import { cepheM, kabaSivaT, kiremitYuz } from "./bulut-k-ortak.js";
import { almasik, yuzN } from "./bulut-k-almasik.js";
import { mezarTakim } from "./bulut-k-mezar.js";
import { cevre as cevre30, turler as turler30 } from "./bulut-c-cevre.js";

const AZ = 166, O0 = [2.9, -2.5], H = 4, DP = 7.3, HT = 6.08, HE = 6.24, HF = 6.68, E1 = 0.75, KM = [0, -3.65], EK = { d0: -7.3, d1: -11.2, hw: 3.95, ht: 4.42 };
// Pembe taş istinat duvarı: u, d, üst kot, yol kotu
const DU = [[-17.6, -5, -1.05, -1.5], [-17.2, 0.5, -0.92, -1.55], [-15.9, 5.2, -0.75, -1.58], [-14.3, 6.6, -0.62, -1.6], [-12.8, 7.6, -0.52, -1.6], [-10.5, 8.6, -0.4, -1.55], [-8.25, 9.15, -0.27, -1.45], [-5.7, 9.45, -0.25, -1.25], [-1, 9.6, -0.22, -1.0], [4, 8.6, -0.2, -0.8], [8, 6.2, -0.2, -0.5]];
const R = { krem: T_(["#dcc5a2"])[0], yes: T_(["#c4bf9b"])[0], yesA: T_(["#a9c0a0"])[0], pem: T_(["#cf9f82"])[0], kir: T_(["#a8492f"])[0], sac: T_(["#94866a"])[0], kir2: T_(["#c08d6c", "#b98565", "#c79575", "#b57f60"]), tas: T_(["#cf9d7c", "#c79373", "#d6a786", "#c08b6b", "#cb9a7f"]), der: T_(["#8a5638"])[0], dog: T_(["#5a2e20"])[0], cam: T_(["#4d5f60"])[0], dem: T_(["#24221f"])[0], koyu: T_(["#2a2622"])[0], ak: T_(["#d8d6cf"])[0], ot: T_(["#5c6b34", "#6f7a40", "#4a5a2a"]), gul: T_(["#6a5338", "#7b6240", "#5f6a38", "#566132"]) };
const bayrakT = () => { const w = 768, h = 512, [c, x] = tuval(w, h); x.fillStyle = "#c8202c"; x.fillRect(0, 0, w, h); x.fillStyle = "#f3f1ee"; x.beginPath(); x.arc(256, 256, 128, 0, 7); x.fill(); x.fillStyle = "#c8202c"; x.beginPath(); x.arc(288, 256, 102, 0, 7); x.fill(); x.fillStyle = "#f3f1ee"; x.beginPath(); for (let i = 0; i < 10; i++) { const a = PI + (i * PI) / 5, q = i % 2 ? 24.5 : 64; x.lineTo(409 + q * Math.cos(a), 256 + q * Math.sin(a)); } x.fill(); return c; };
const betT = () => { const n = 512, [c, x] = tuval(n), r = rasgele(2631); x.fillStyle = "#e4e2dc"; x.fillRect(0, 0, n, n); for (let i = 0; i < 9000; i++) { x.fillStyle = r() < 0.5 ? `rgba(70,62,48,${r() * 0.16})` : `rgba(255,252,240,${r() * 0.2})`; const q = 0.6 + r() ** 5 * 9; x.beginPath(); x.ellipse(r() * n, r() * n, q, q * (0.6 + r()), r() * 3, 0, 7); x.fill(); } return c; };
const cimT = () => { const n = 512, [c, x] = tuval(n), r = rasgele(2641); x.fillStyle = "#5f6b3e"; x.fillRect(0, 0, n, n); for (let i = 0; i < 26000; i++) { x.strokeStyle = ["rgba(60,72,34,.35)", "rgba(150,158,104,.35)", "rgba(110,98,62,.3)", "rgba(96,116,60,.4)"][(r() * 4) | 0]; x.lineWidth = 0.8 + r() * 1.4; const a = r() * n, b = r() * n; x.beginPath(); x.moveTo(a, b); x.lineTo(a + (r() - 0.5) * 9, b + (r() - 0.5) * 12); x.stroke(); } return c; };
const malz = (cep) => soMalzeme("dfk", cep, 2601, (Y) => ({ dfkTas: kufekiM(doku(Y(betT()), { tam: true })), dfkSiva: kufekiM(doku(Y(kabaSivaT(2607)), { tam: true })), dfkPul: Mt({ map: doku(Y(betT()), { tam: true }), roughness: 0.85, side: 2 }), dfkBayrak: levhaM(bayrakT(), cep, { roughness: 0.85, side: 2 }), dfkDemir: Mt({ roughness: 0.55, metalness: 0.3 }), dfkAhsap: Mt({ roughness: 0.5 }), dfkOt: Mt({ roughness: 0.95, side: 2 }), dfkCim: Mt({ map: doku(Y(cimT()), { tam: true }), roughness: 1 }) }));

export function dursunFakihGeyve(S) {
  const cep = !!S.cep, r = rasgele(2603), M0 = cepheM(O0, AZ, 0), [wx, wy] = M0.q(-9, 11), g = S.ham(wx, wy) + 1.5, M = cepheM(O0, AZ, g), Q = M.q, ters = M.ters, Wp = (u, d, h) => M(u, h, d), dikMi = () => globalThis.innerWidth < globalThis.innerHeight * 0.8, kis = (t) => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); }, orta = Q(...KM);
  // Duvara en yakın nokta: uzaklık (içeride +), üst kot, yol kotu
  const yak = (u, d) => { let b = [1e9]; for (let i = 0; i + 1 < DU.length; i++) { const [a0, a1, t0, y0] = DU[i], [b0, b1, t1, y1] = DU[i + 1], x = b0 - a0, y = b1 - a1, l = x * x + y * y, t = Math.max(0, Math.min(1, ((u - a0) * x + (d - a1) * y) / l)), px = u - a0 - x * t, py = d - a1 - y * t, e = Math.hypot(px, py); if (e < b[0]) b = [e, x * py - y * px > 0 ? -1 : 1, t0 + (t1 - t0) * t, y0 + (y1 - y0) * t]; } return b; };
  const zem = (u, d) => { const [e, s, t, y] = yak(u, d); if (s < 0) return y + 0.06 * Math.min(e, 1); const k = kis((e - 0.2) / 6.5); return (t - 0.1) * (1 - k); }, ici = (u, d, e = 0) => Math.abs(u) < H + e && d < e && d > EK.d1 - e;
  const o = {
    C: orta, g, W: (x, y, h) => [x, y, g + h], F: 0, T: (x, y) => [x, y], merkez: orta, yari: 9, on: yonV(AZ + 38), tepe: 11.5, alttan: 1, vakit: "ogle", hedefKay: [0, 0], engeller: [], insanOto: 0, icMalzeme: () => malz(cep), yama: { m: orta, y: 38 }, yayDar: [-5, 6],
    yer: (x, y, h) => { const [u, d] = ters(x, y), [e, s] = yak(u, d), z = g + (s > 0 && e < 2 ? yak(u, d)[3] - 0.15 : zem(u, d) - (s > 0 && e < 4.4 ? 0.22 : 0.03)), q = s < 0 ? kis((e - 7) / 14) : Math.max(kis((-d - 13) / 14), kis((u - 7) / 14), kis((-u - 16) / 8)); return z + (h - z) * q; },
    serbest: (x, y) => { const [u, d] = ters(x, y); if (ici(u, d, 0.4) || yak(u, d)[0] < 0.7) return false; return undefined; },
    dolu: [[Q(-H, 0), Q(H, 0), Q(H, EK.d1), Q(-H, EK.d1)]], alan: [["cim", [...DU.slice(1, -1).map(([u, d]) => Q(u, d - 0.3)), Q(9, -12), Q(-16, -12)]], ["asfalt", [...DU.slice(1, 9).map(([u, d]) => Q(u, d)), ...DU.slice(1, 9).reverse().map(([u, d]) => { const l = Math.hypot(u, d + 4); return Q(u * (1 + 7.5 / l), (d + 4) * (1 + 7.5 / l) - 4); })]]],
    agac: [["servi", ...Q(-12.6, -5.5), 1.05], ["servi", ...Q(-14.6, -9), 0.95], ["servi", ...Q(-10.5, -13.5), 0.9], ["servi", ...Q(-15.5, -13), 0.8], ["cam", ...Q(12.5, -9), 1.0, "karacam"], ["servi", ...Q(10.5, 0.5), 0.6]], sil: (b) => { const [u, d] = ters(...b.m); return Math.hypot(u, d + 4) < 8; }, yuru: [...Q(-17, 14), ...Q(-3, 14.5)]
  };
  o.bakisSec = () => { const k = dikMi(); o.bakis = { u: yonV(AZ + (k ? 40 : 38)), e: 0.015, d: k ? 33 : 29 }; }; o.bakisSec();
  o.ziyaret = () => [
    { yol: [Wp(-19, 15, 0.1), Wp(-14, 12.5, 0.1)], bak: M(-1.5, 4.2, -2), ad: "Dursun Fakih makamı", yazi: "Kaynağa göre Dursun Fakih, Şeyh Edebâlî’nin damadı ve Osman Gazi’nin bacanağıdır; Osman Gazi adına ilk hutbeyi o okumuştur. Küre köyünün tepesindeki bu yapı kabri değil, makamıdır." },
    { yol: [Wp(-14, 12.5, 0.1), Wp(-7, 12.6, 0.25), Wp(-1.5, 12.2, 0.6)], bak: M(0, 3.6, 0), ad: "Yola bakan yüz", yazi: "Köşeler pembe, yüzler krem ve açık yeşil sıvalıdır. Pencerenin üstündeki kabartma kaş kemer biçimindedir. Kubbe pul biçimli kiremitle kaplıdır. Bir Fâtiha okunur." },
    { yol: [Wp(-1.5, 12.2, 0.6), Wp(-12, 12.3, 0.2), Wp(-19.5, 6.5, 0.1)], bak: M(-4, 2.8, -6.5), ad: "Alçak ek bölüm", yazi: "Yanda küçük kubbeli, alçak bir bölüm vardır. Giriş, arka yüzler ve yapının içi fotoğraflarda görünmediği için girişi çizilmedi, arkası sade ve yaklaşık bırakıldı. Kaynağa göre kabri Bilecik’te, Şeyh Edebâlî’nin yanındadır." }
  ];
  o.insan = () => [];
  const T = takim(S, "dfk", { r, L: R.tas, dz: R.der }), { Y, pano, yanlar, sec } = T, { bx } = almasik(S, T, { tas: R.tas, tugla: R.tas, harc: R.der }), Z = mezarTakim(S, "dfk", M, T, r), dg = (a, b, c, d) => [[a, c], [b, c], [b, d], [a, d]], UV = [0, 0, 1, 0, 1, 1, 0, 1], sv = (N, P, k, c, D = []) => pano("dfkSiva", N, P, k, c, (s, h) => [s / 1.6, h / 1.6], D);
  o.yap = () => { turler30(S, o); const bos = (x, y) => { const [u, d] = ters(x, y); return ici(u, d, 0.8) || (yak(u, d)[1] < 0 && yak(u, d)[0] < 11) || yak(u, d)[0] < 0.6; }, agacsiz = (x, y) => { const [u, d] = ters(x, y); return ici(u, d, 3) || (d > -3 && d < 26 && u > -26 && u < 9); }; aralikAc(S, o, bos); if (S.serpistir) { const e = S.serpistir; S.serpistir = function (b) { const d = e.call(this, b); if (d.ot) d.ot = d.ot.filter(([x, y]) => !bos(x, y)); return d; }; } ayikla(S, o, (x, y) => !agacsiz(x, y)); govde(); ek(); kubbe(M, KM, [[3.6, 6.86], [3.52, 7.35], [3.35, 7.85], [3.18, 8.35], [2.94, 8.82], [2.6, 9.3], [2.15, 9.72], [1.58, 10.02], [0.85, 10.24], [0.02, 10.4]], 44); alem(0, KM[1], 10.36, 1.12); duvar(); cevre(); cevre30Yap(); };
  function cevre30Yap() { // 30. tur: fotoğraftaki çevre
    const K30 = { ...o, P: Q, ab: ters, g }, kahve = T_(["#4f453c", "#5c5147", "#43392f"]);
    cevre30(S, K30, { agac: [["karacam", -15.2, -3.5, 0.95], ["servi", -11.2, -4.2, 1.35], ["servi", 6.8, 2.2, 0.8], ["karacam", -13.5, -7.5, 0.8]], sil: (a, b) => a > -34 && a < 20 && b > -30 && b < 4 });
  }
  // Kaş kemer (soğan ucu): yarım en w, taban y, tepe t
  const kas = (cx, w, y, t, n = 14) => { const P = []; for (let i = 0; i <= n; i++) { const s = i / n; const K = [[0, 0], [0.09, 0.03], [0.18, 0.14], [0.27, 0.31], [0.38, 0.48], [0.52, 0.63], [0.68, 0.72], [0.82, 0.78], [0.91, 0.85], [1, 1]]; let j = 0; while (j < K.length - 2 && s > K[j + 1][0]) j++; const f = (s - K[j][0]) / (K[j + 1][0] - K[j][0]); P.push([cx - w + w * s, y + (t - y) * (K[j][1] + (K[j + 1][1] - K[j][1]) * f)]); } return [...P, ...P.slice(0, -1).reverse().map(([a, h]) => [2 * cx - a, h])]; };
  const cizgi = (N, P, k, q, c, ad = "dfkSiva") => { for (let i = 0; i + 1 < P.length; i++) cubuk(S, ad, N(P[i][0], P[i][1], k), N(P[i + 1][0], P[i + 1][1], k), q, c, 6); };
  const yuvarlak = (a, b, c, d, q, n = 5) => { const P = [[a, c]]; for (let i = 0; i <= n; i++) { const f = PI - (i / n) * PI * 0.5; P.push([a + q + q * Math.cos(f), d - q + q * Math.sin(f)]); } for (let i = 0; i <= n; i++) { const f = PI / 2 - (i / n) * PI * 0.5; P.push([b - q + q * Math.cos(f), d - q + q * Math.sin(f)]); } P.push([b, c]); return P; };
  function pencere(N, m, w, h0, h1, c0 = 0.24) {
    const P = dg(m - w, m + w, h0, h1), F = dg(m - w - c0, m + w + c0, h0 - 0.05, h1 + c0); sv(N, F, 0.03, R.krem, [P]); cizgi(N, [...F, F[0]], 0.03, 0.018, R.yesA); yanlar("dfkSiva", N, [...P, P[0]], 0.03, -0.14, kar(R.krem, 0.8)); bx("Siva", N, m - w - c0, m + w + c0, h0 - 0.12, h0 - 0.05, 0, 0.09, R.krem);
    pano("dfkCam", N, P, -0.12, R.cam); const q = 0.05, hs = h0 + (h1 - h0) * 0.7; for (const [a, b, e, f] of [[m - w, m - w + q, h0, h1], [m + w - q, m + w, h0, h1], [m - w, m + w, h0, h0 + q], [m - w, m + w, h1 - q, h1], [m - 0.065, m + 0.065, h0, h1]]) bx("Ahsap", N, a, b, e, f, -0.12, -0.06, R.dog); for (const s of [-1, 1]) bx("Ahsap", N, s < 0 ? m - w + q : m + 0.045, s < 0 ? m - 0.045 : m + w - q, hs, hs + 0.028, -0.12, -0.09, R.dog); bx("Ahsap", N, m - 0.006, m + 0.006, h0, h1, -0.06, -0.057, kar(R.dog, 0.25)); return P;
  }
  // Bir yüz: pembe çerçeve, yeşil alan, köşeleri yuvarlak kabartma, kaş kemer
  function yuz(N, tam, wm, ww) {
    const l = N.l, m = l / 2, c = 0.6, Hc = 5.86, pn = [wm - ww, wm + ww, 0.91, 2.53], DL = tam ? [dg(pn[0], pn[1], pn[2], pn[3])] : [];
    sv(N, dg(0, l, -0.6, HT), 0, R.pem, [dg(c, l - c, 0.02, Hc)]); const b = 2.55 * (l / 8) + 0.0, A = kas(m, b, 3.05, 4.13), U = kas(m, b, 3.86, 4.98), ic = [[m - b, 0.02], [m + b, 0.02], ...A.slice().reverse()];
    sv(N, dg(c, l - c, 0.02, Hc), -0.02, R.yes, [ic]); cizgi(N, [[c, 0], [c, Hc], [l - c, Hc], [l - c, 0]], -0.012, 0.028, R.kir); sv(N, ic, -0.05, R.krem, DL); yanlar("dfkSiva", N, [...A], -0.05, -0.02, kar(R.yesA, 0.8));
    cizgi(N, [[m - b, 0.02], ...A, [m + b, 0.02]], -0.02, 0.022, R.yesA); const F = yuvarlak(m - b, m + b, 3.9, 5.12, 0.24); for (const s of [0, 1]) { const Y0 = U.slice(s ? 14 : 0, s ? 29 : 15), p = s ? [[m, 5.12], [m + b, 5.12], [m + b, 3.86], ...Y0.slice().reverse()] : [...Y0, [m, 5.12], [m - b, 5.12]]; sv(N, p, -0.005, R.krem); } cizgi(N, F, -0.005, 0.024, R.yesA); cizgi(N, U, -0.005, 0.024, kar(R.yesA, 1.1));
    if (tam) pencere((s, h, k = 0) => N(s, h, k - 0.05), wm, ww, 0.91, 2.53);
  }
  // Geniş beton saçak ve kiremit kenarı
  function sacak(P, h0, h1, h2, e, ic, kn) {
    const n = P.length, m = [P.reduce((a, p) => a + p[0], 0) / n, P.reduce((a, p) => a + p[1], 0) / n], K = (q) => P.map(([u, d]) => [u + Math.sign(u - m[0]) * q, d + Math.sign(d - m[1]) * q]), A = K(0), B = K(e), D = K(-ic); for (let i = 0; i < n; i++) { if (kn && !kn[i]) continue; const j = (i + 1) % n, l = Math.hypot(B[j][0] - B[i][0], B[j][1] - B[i][1]), N = yuzN(M, B[i], B[j]); Y("Tas").dort(M(A[i][0], h0 - 0.12, A[i][1]), M(A[j][0], h0 - 0.12, A[j][1]), M(B[j][0], h0, B[j][1]), M(B[i][0], h0, B[i][1]), [0, 0, l / 2, 0, l / 2, 0.4, 0, 0.4], kar(R.sac, 0.62)); Y("Tas").dort(N(0, h0, 0), N(l, h0, 0), N(l, h1, 0), N(0, h1, 0), [0, 0, l / 2, 0, l / 2, 0.22, 0, 0.22], R.sac); kiremitYuz(S, "dfkPul", N(-0.03, h1, 0.05), N(l + 0.03, h1, 0.05), M(D[j][0], h2, D[j][1]), M(D[i][0], h2, D[i][1]), R.kir2, r, { en: 0.3, q: 0.05 }); }
  }
  function govde() {
    const K = [[-H, 0], [H, 0], [H, -DP], [-H, -DP]]; yuz(yuzN(M, K[0], K[1]), 1, H - 0.05, 0.72); yuz(yuzN(M, K[1], K[2]), 1, DP / 2, 0.6); yuz(yuzN(M, K[2], K[3]), 0, H, 0.6); yuz(yuzN(M, K[3], K[0]), 1, DP / 2 - 0.25, 0.6);
    sacak(K, HE, HF, 6.98, E1, 1.2);
  }
  function ek() {
    const a = -H + 0.03, b = H - 0.03, K = [[a, EK.d0], [b, EK.d0], [b, EK.d1], [a, EK.d1]]; for (const [i, w] of [[1, 1], [2, 0], [3, 1]]) { const N = yuzN(M, K[i], K[(i + 1) % 4]), l = N.l, m = w ? (i === 3 ? 2.2 : l - 2.2) : l / 2, c = 0.34; sv(N, dg(0, l, -0.6, EK.hw - 0.05), 0, R.pem, [yuvarlak(c, l - 0.1 - c * 0.3, 0.02, 3.45, 0.2)]); const F = yuvarlak(c, l - 0.1 - c * 0.3, 0.02, 3.45, 0.2); sv(N, F, -0.03, R.krem, w ? [dg(m - 0.5, m + 0.5, 0.6, 2.33)] : []); cizgi(N, F, -0.015, 0.03, R.kir); if (w) pencere((s, h, k = 0) => N(s, h, k - 0.03), m, 0.5, 0.6, 2.33); }
    sacak(K, EK.hw + 0.05, EK.ht, 4.6, 0.62, 1.0, [0, 1, 1, 1]); const dp = -9.3; Y("Pul").dort(M(-3, 4.6, EK.d0), M(3, 4.6, EK.d0), M(3, 4.6, EK.d1 + 1), M(-3, 4.6, EK.d1 + 1), UV, R.kir2[1]); kubbe(M, [-1.7, dp], [[1.75, 4.5], [1.7, 4.8], [1.55, 5.15], [1.3, 5.5], [0.95, 5.8], [0.5, 6], [0.02, 6.1]], 24);
  }
  // Pul kiremitli kubbe: her sıra alttakinin üstüne biner, alt kenarı dalgalı
  function kubbe(N, [cu, cd], P, n) {
    const m = cep ? n : n * 4, prof = (t) => { const x = t * (P.length - 1), i = Math.min(P.length - 2, x | 0), f = x - i; return [P[i][0] + (P[i + 1][0] - P[i][0]) * f, P[i][1] + (P[i + 1][1] - P[i][1]) * f]; }, s = Math.round((P.length - 1) * 1.45);
    for (let j = 0; j < s; j++) { const [r0, h0] = prof(j / s), [r1, h1] = prof(Math.min(1, (j + 1.12) / s)), nn = r0 < 1.2 ? n / 2 : r0 < 2.3 ? Math.round(n * 0.75) : n, mm = nn * (cep ? 2 : 4); for (let i = 0; i < mm; i++) { const b = (2 * PI * i) / mm, e = (2 * PI * (i + 1)) / mm, k = Math.floor(i / (mm / nn)), dalga = (q) => { const f = (q % (mm / nn)) / (mm / nn); return Math.sin(f * PI); }, f0 = dalga(i), f1 = i % (mm / nn) === mm / nn - 1 ? 0 : dalga(i + 1), c = kar(R.kir2[(k * 7 + j * 5 + ((k * j) % 3)) % 4], 0.95 + 0.09 * ((k * 13 + j * 7) % 5) / 5), pt = (a, q, h) => N(cu + q * Math.cos(a), h, cd + q * Math.sin(a)), A = pt(b, r0 + 0.06 + 0.03 * f0, h0 - 0.06 * f0), B = pt(e, r0 + 0.06 + 0.03 * f1, h0 - 0.06 * f1), C = pt(e, r1 + 0.005, h1), D = pt(b, r1 + 0.005, h1); Y("Pul").dort(A, B, C, D, [i / 8, 0, (i + 1) / 8, 0, (i + 1) / 8, 0.25, i / 8, 0.25], c); Y("Pul").dort(pt(b, r0 - 0.02, h0 - 0.01), pt(e, r0 - 0.02, h0 - 0.01), B, A, [0, 0, 0.1, 0, 0.1, 0.1, 0, 0.1], kar(c, 0.3)); } }
  }
  function alem(u, d, z, b) {
    cubuk(S, "dfkDemir", M(u, z, d), M(u, z + b * 0.86, d), 0.022, R.dem, 8); for (const [f, q] of [[0.05, 0.075], [0.2, 0.07], [0.35, 0.062], [0.5, 0.055], [0.64, 0.045], [0.76, 0.035]]) Z.sil("Demir", u, d, [[0.01, z + b * f - q * 0.8], [q * 0.8, z + b * f - q * 0.4], [q, z + b * f], [q * 0.8, z + b * f + q * 0.4], [0.01, z + b * f + q * 0.8]], R.dem, 12);
    const L = Array.from({ length: 17 }, (_, i) => { const a = -PI * 0.5 + (i / 16 - 0.5) * 1.62 * PI; return [u + 0.085 * Math.cos(a), z + b * 0.86 + 0.085 + 0.085 * Math.sin(a)]; }); for (let i = 0; i < 16; i++) cubuk(S, "dfkDemir", M(L[i][0], L[i][1], d), M(L[i + 1][0], L[i + 1][1], d), 0.006 + 0.012 * Math.sin((i + 0.5) / 16 * PI), R.dem, 6);
  }
  function duvar() {
    // Uzun parçalara bölünmüş, üstü basamaklı kapaklı duvar
    const L = [0]; for (let i = 1; i < DU.length; i++) L.push(L[i - 1] + Math.hypot(DU[i][0] - DU[i - 1][0], DU[i][1] - DU[i - 1][1])); const top = L[L.length - 1], at = (s) => { let i = 0; while (i < L.length - 2 && s > L[i + 1]) i++; const t = (s - L[i]) / (L[i + 1] - L[i]); return DU[i].map((v, k) => v + (DU[i + 1][k] - v) * t); }, n = Math.round(top / 2.1);
    for (let i = 0; i < n; i++) { const A = at((top * i) / n), B = at((top * (i + 1)) / n), N = yuzN(M, A, B), l = N.l, t = Math.max(A[2], B[2]), y0 = Math.min(A[3], B[3]) - 0.35, hs = 0.3; pano("dfkTas", N, dg(-0.02, l + 0.02, y0, t - 0.1), -0.02, R.der); let h = t - 0.1, j = 0; while (h > y0) { const a = Math.max(y0, h - hs), m = Math.max(2, Math.round(l / 0.62)); for (let k = 0; k < m; k++) bx("Tas", N, (l * k) / m + 0.002, (l * (k + 1)) / m - 0.002, a + 0.012, h, -0.02, 0.012, kar(sec(R.tas), 0.97 + 0.05 * r())); h = a; j++; }
      bx("Tas", N, -0.02, l + 0.02, y0, t - 0.1, -0.32, -0.3, R.der); const m = 3; for (let k = 0; k < m; k++) { const a = (l * k) / m + (k ? 0.004 : -0.02), b = (l * (k + 1)) / m - (k === m - 1 ? -0.02 : 0.004), c = kar(sec(R.tas), 1.08), p = [[-0.34, t - 0.1], [-0.34, t - 0.03], [-0.29, t], [0.03, t], [0.08, t - 0.03], [0.08, t - 0.09], [0.05, t - 0.1]]; for (let q = 0; q + 1 < p.length; q++) Y("Tas").dort(N(a, p[q + 1][1], p[q + 1][0]), N(b, p[q + 1][1], p[q + 1][0]), N(b, p[q][1], p[q][0]), N(a, p[q][1], p[q][0]), [0, 0, 0.3, 0, 0.3, 0.05, 0, 0.05], c); for (const s of [a, b]) Y("Tas").dort(N(s, t - 0.1, -0.34), N(s, t - 0.1, 0.05), N(s, t, 0.03), N(s, t, -0.29), UV, kar(c, 0.8)); } }
    // Duvarın ardındaki dolgu: araziyle birleşen çim şerit
    { const m = Math.round(top / 0.8), W = [0.22, 1, 2, 3.2, 4.8], P = (i, j) => { const s = (top * i) / m, a = at(Math.max(0, s - 0.4)), b = at(Math.min(top, s + 0.4)), l = Math.hypot(b[0] - a[0], b[1] - a[1]), p = at(s), u = p[0] + ((b[1] - a[1]) / l) * W[j], d = p[1] - ((b[0] - a[0]) / l) * W[j]; return [M(u, zem(u, d) - (j === 4 ? 0.12 : 0), d), u / 2.2, d / 2.2]; }; for (let i = 0; i < m; i++) for (let j = 0; j < 4; j++) { const a = P(i, j), b = P(i + 1, j), c = P(i + 1, j + 1), e = P(i, j + 1); Y("Cim").dort(a[0], b[0], c[0], e[0], [a[1], a[2], b[1], b[2], c[1], c[2], e[1], e[2]], [1, 1, 1]); } }
    // Bahçe fenerleri
    for (const [u, d] of [[-9.6, 8.1], [1.6, 8.3]]) { const z = zem(u, d); cubuk(S, "dfkDemir", M(u, z - 0.2, d), M(u, z + 0.22, d), 0.025, R.dem, 8); Z.sil("Cam", u, d, [[0.055, z + 0.24], [0.085, z + 0.42]], T_(["#b8b4a4"])[0], 6); Z.sil("Demir", u, d, [[0.02, z + 0.2], [0.07, z + 0.22], [0.065, z + 0.25]], R.dem, 6); Z.sil("Demir", u, d, [[0.12, z + 0.42], [0.07, z + 0.49], [0.015, z + 0.55]], R.dem, 6); }
  }
  function cevre() {
    // Köşedeki ince servi
    { const u0 = -3.4, d0 = 1.25, z = zem(u0, d0), b = 5.1, F = Y("Ot"), n = cep ? 1500 : 5200, K = T_(["#2c3a24", "#36452a", "#24301d", "#414e2f"]); cubuk(S, "dfkOt", M(u0, z - 0.1, d0), M(u0, z + b * 0.9, d0), 0.05, T_(["#4b3a2a"])[0], 6); for (let i = 0; i < n; i++) { const t = r() ** 1.15, q = 0.4 * Math.sin(Math.min(1, t * 5 + 0.25) * PI * 0.5) * (1 - t) ** 0.55 * (0.45 + 0.6 * r()), a = r() * 2 * PI, p = [u0 + q * Math.cos(a), z + 0.12 + t * b, d0 + q * Math.sin(a)], w = 0.018 + r() * 0.02, l = 0.1 + r() * 0.13, x = -Math.sin(a) * w, y = Math.cos(a) * w, e = 0.03; F.dort(M(p[0] - x, p[1], p[2] - y), M(p[0] + x, p[1], p[2] + y), M(p[0] + x * 0.3 + e * Math.cos(a), p[1] + l, p[2] + y * 0.3 + e * Math.sin(a)), M(p[0] - x * 0.3 + e * Math.cos(a), p[1] + l, p[2] - y * 0.3 + e * Math.sin(a)), UV, kar(sec(K), 0.55 + q * 1.6)); } }
    // Bodur gül çalıları
    for (const [u, d, b] of [[-5.2, -4.8, 1.0], [-5.6, -8.2, 0.9], [-5.3, 0.8, 1.05], [-1.2, 1.5, 0.8], [0.6, 1.3, 1.0], [3, 1.2, 0.75], [5.4, 1.2, 0.8], [6.8, 3.5, 0.9]]) { const z = zem(u, d); for (let i = 0; i < 9; i++) { const a = r() * 2 * PI, q = 0.15 + r() * 0.45, p = [u + q * Math.cos(a), z + b * (0.6 + 0.5 * r()), d + q * Math.sin(a)]; cubuk(S, "dfkOt", M(u + q * 0.15 * Math.cos(a), z - 0.05, d + q * 0.15 * Math.sin(a)), M(...p), 0.009, R.gul[0], 5); for (let k = 0; k < (cep ? 14 : 46); k++) { const t = 0.35 + 0.7 * r(), w = 0.03 + r() * 0.025, f = r() * 6.3, P = [u + q * t * Math.cos(a) + (r() - 0.5) * 0.16, z + (p[1] - z) * t + (r() - 0.5) * 0.12, d + q * t * Math.sin(a) + (r() - 0.5) * 0.16], x = Math.cos(f) * w, y = Math.sin(f) * w; Y("Ot").dort(M(P[0] - x, P[1], P[2] - y), M(P[0] + y * 0.6, P[1] + w * 0.4, P[2] - x * 0.6), M(P[0] + x, P[1] + w * 0.5, P[2] + y), M(P[0] - y * 0.6, P[1] + w * 0.3, P[2] + x * 0.6), UV, sec(R.gul)); } } }
    for (let i = 0; i < (cep ? 500 : 2600); i++) { const u = -15 + r() * 22, d = -5 + r() * 14, e = yak(u, d); if (e[1] < 0 || e[0] < 0.5 || ici(u, d, 0.15)) continue; ot(Y("Ot"), M(u, zem(u, d) - 0.03, d), 0.1 + r() * 0.16, r, R.ot, 5); }
    // Bayrak direği (arkada)
    const bu = 2.2, bd = -12.6, z = 13.7; cubuk(S, "dfkDemir", M(bu, -1, bd), M(bu, z, bd), 0.045, R.ak, 8); const nx = 10, F = Y("Bayrak"), w = 1.75, h = 1.15, P = (i, j) => { const s = i / nx; return M(bu - 0.05 - w * s * 0.8, z - 0.1 - h * (1 - j) - 0.12 * s, bd - w * s * 0.58 + 0.1 * Math.sin(s * 7) * s); }; for (let i = 0; i < nx; i++) F.dort(P(i, 0), P(i + 1, 0), P(i + 1, 1), P(i, 1), [i / nx, 0, (i + 1) / nx, 0, (i + 1) / nx, 1, i / nx, 1], [1, 1, 1]);
  }
  return o;
}
