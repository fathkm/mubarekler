// ABDÜSSÂDIK ÂMİR BİN SÂME MAKAMI (Eğrikapı): mezarlık içinde üstü açık, demir parmaklıklı küçük taş türbe ve yeşil boyalı lahit.
// Dayanak: Commons'ta Ahmet Yurtbakan'ın 1 Kasım 2025 tarihli iki fotoğrafı (CC BY-SA 4.0).
// Tahminler: ölçüler lahdin boyundan, yön fotoğraftaki gölgeden ve saatinden; sol ve arka yüz, görünen yüzlerin eşi sayıldı. Taşlarda okunur bir yazı görünmediği için yazı konmadı.
import { doku, rasgele, tuval } from "./dokular.js";
import { isle } from "./foto.js";
import { cubuk } from "./hudayi.js";
import { ag } from "./uc-kumbetler-orgu.js";
import { lokma } from "./istanbul-dort-ortak.js";
import { malzeme, yarim, levhaM, kar, PI } from "./cimcime-ortak.js";
import { Mt, T_, sivaD } from "./bursevi-hayrani-doku.js";
import { dikTas } from "./fatma-hanim-ortak.js";
import { lekele } from "./fatih.js";
import { renk } from "./yapi.js";
import { D4, B1, cev, eksen, sahneO, bosalt, takimla, yaprakla, cimen, yuzey, gulce } from "./sahabe-ortak.js";

const R = { tas: renk("#c6b5a5"), harp: renk("#998f86"), demir: renk("#3c4a42"), kara: renk("#1d1f1f"), yesil: renk("#2f6a54"), mermer: renk("#dedcd6"), duvar: renk("#b3aa9a"), yaprak: T_(["#4f7a34", "#6a9444", "#3e642b", "#85a955"]), sarmasik: T_(["#35552a", "#456b31", "#587f3a"]), mezar: T_(["#c4c3bd", "#d2d1cb", "#b3b2ab"]), ot: T_(["#5f7d38", "#74904a"]) };
const A = 1.8, BB = 2.5, H0 = 0.5, H1 = 2.08, H2 = 2.52, HT = 3.02, KAL = 0.26; // kaide üstü, yan açıklık üstü, kiriş üstü, ortadaki yüksek alın
const ON = [[0.4, 1.0], [1.32, 2.28], [2.6, 3.2]], YAN = [[0.4, 1.6], [1.9, 3.1], [3.4, 4.6]];

// Düzgün yontulmuş açık taş; üstte siyah yağmur isi, dipte nem. Tuval 4 m'dir, alt kenar kaide dibi
const tasT = () => { const n = 1024, [c, x] = tuval(n, n), r = rasgele(1790), m = n / 4; x.fillStyle = "#f1ede6"; x.fillRect(0, 0, n, n); lekele(x, n, n, 1791, 0.14);
  for (let i = 0; i < 9000; i++) { x.fillStyle = r() < 0.6 ? "rgba(90,76,62,.14)" : "rgba(255,255,250,.2)"; x.fillRect(r() * n, r() * n, 1 + r() * 3, 1 + r() * 2); }
  for (let i = 0; i < 90; i++) { const X = r() * n, w = 10 + r() * 70, Y = n - (HT + 0.1) * m + r() * 60, l = 60 + r() ** 2 * 190, a = 0.1 + r() * 0.32; for (const o of [0, -n]) { const g = x.createLinearGradient(0, Y, 0, Y + l); g.addColorStop(0, `rgba(42,40,44,${a})`); g.addColorStop(0.5, `rgba(52,48,50,${a * 0.7})`); g.addColorStop(1, "rgba(52,48,50,0)"); x.fillStyle = g; x.fillRect(X + o, Y, w, l); } }
  for (let i = 0; i < 40; i++) { const X = r() * n, q = 30 + r() * 80, Y = n - r() * 0.35 * m; for (const o of [0, -n]) { const g = x.createRadialGradient(X + o, Y, 0, X + o, Y, q); g.addColorStop(0, "rgba(84,74,62,.3)"); g.addColorStop(1, "rgba(84,74,62,0)"); x.fillStyle = g; x.fillRect(X + o - q, Y - q, 2 * q, 2 * q); } }
  return c; };
const levhaT = () => { const [c, x] = tuval(512, 224); x.fillStyle = "#e4e2dd"; x.fillRect(0, 0, 512, 224); lekele(x, 512, 224, 1792, 0.1); x.fillStyle = "#4a4746"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = "600 58px Arial, sans-serif"; x.fillText("Hz. ABDUSSADIK", 256, 74, 470); x.fillText("AMİR İBN–İ SAME", 256, 152, 470); return c; };
// Yeşil boyalı mermer: dökülen boya altından açık yeşil; uzun yüzde üç gülçe
const boyaT = (gul) => { const w = 1024, h = 256, [c, x] = tuval(w, h), r = rasgele(1793); x.fillStyle = "#2c5a45"; x.fillRect(0, 0, w, h); lekele(x, w, h, 1794, 0.22); for (let i = 0; i < 420; i++) { x.fillStyle = r() < 0.6 ? `rgba(74,164,122,${0.25 + r() * 0.5})` : `rgba(26,52,44,${0.12 + r() * 0.25})`; x.beginPath(); const X = r() * w, Y = r() < 0.5 ? r() * h : (r() < 0.5 ? r() * 40 : h - r() * 40), q = 1.5 + r() ** 2 * 11; for (let k = 0; k < 8; k++) { const a = (k / 8) * 6.283, e = q * (0.5 + r()); x.lineTo(X + Math.cos(a) * e * 1.6, Y + Math.sin(a) * e * 0.8); } x.fill(); } if (gul) for (const X of [220, 512, 804]) { x.fillStyle = x.strokeStyle = "rgba(16,38,31,.5)"; x.save(); x.translate(2, 3); gulce(x, X, 128, 50, 14); gulce(x, X, 128, 25, 8); x.restore(); x.fillStyle = x.strokeStyle = "rgba(92,146,120,.55)"; gulce(x, X, 128, 50, 14); gulce(x, X, 128, 25, 8); } return c; };
const cakilT = () => { const n = 512, [c, x] = tuval(n, n), r = rasgele(1795); x.fillStyle = "#8f8b83"; x.fillRect(0, 0, n, n); for (let i = 0; i < 620; i++) { const X = r() * n, Y = r() * n, a = 13 + r() * 11, t = r() * 3, v = 205 + r() * 48; for (const o of [0, -n, n]) for (const p of [0, -n, n]) { if (X + o < -20 || X + o > n + 20 || Y + p < -20 || Y + p > n + 20) continue; x.fillStyle = "rgba(60,56,52,.45)"; x.beginPath(); x.ellipse(X + o + 2, Y + p + 3, a, a * 0.62, t, 0, 7); x.fill(); x.fillStyle = `rgb(${v | 0},${(v * 0.985) | 0},${(v * 0.96) | 0})`; x.beginPath(); x.ellipse(X + o, Y + p, a, a * 0.62, t, 0, 7); x.fill(); } } return c; };
// Bahçenin karo döşemesi: kırık taş parçalı pembe ve boz karolar
const karoT = () => { const n = 1024, [c, x] = tuval(n, n), r = rasgele(1796), K = 6, k = n / K; for (let j = 0; j < K; j++) for (let i = 0; i < K; i++) { x.fillStyle = (j === 2 || (j === 5 && i > 2)) ? "#ab9089" : ["#a79f9c", "#aea6a2", "#a0999a"][(r() * 3) | 0]; x.fillRect(i * k, j * k, k, k); } for (let i = 0; i < 16000; i++) { x.fillStyle = r() < 0.55 ? `rgba(236,230,224,${0.25 + r() * 0.4})` : `rgba(96,84,84,${0.15 + r() * 0.3})`; const q = 1 + r() * 3.4; x.beginPath(); x.ellipse(r() * n, r() * n, q, q * 0.7, r() * 3, 0, 7); x.fill(); } x.strokeStyle = "rgba(84,76,74,.7)"; x.lineWidth = 2.5; for (let i = 0; i <= K; i++) { x.beginPath(); x.moveTo(i * k, 0); x.lineTo(i * k, n); x.moveTo(0, i * k); x.lineTo(n, i * k); x.stroke(); } lekele(x, n, n, 1797, 0.2); return c; };
const M_ = (cep) => malzeme("sas", cep, () => { const Y = yarim(cep); return {
  sasTas: isle(Mt({ map: doku(Y(tasT())), roughness: 0.95 }), "puruzlu", { uv: [4, 4], guc: 0.55, kabart: 1, doy: 0.05 }), sasLevha: levhaM(levhaT(), cep), sasGul: levhaM(boyaT(1), cep, { roughness: 0.5 }), sasBoya: Mt({ map: doku(boyaT(0)), roughness: 0.5 }),
  sasCakil: Mt({ map: doku(Y(cakilT())), roughness: 0.7 }), sasKaro: isle(Mt({ map: doku(Y(karoT())), roughness: 0.9 }), "puruzlu", { uv: [4, 4], guc: 0.3, kabart: 0.5, doy: 0.04 }), sasToprak: Mt({ map: doku(sivaD(1798, 0.3)), roughness: 1 })
}; });

export function abdussadik(S) {
  const X = eksen(S, [0, 0], 225, [7, 6]), { P, W, ab, hat, yuzler, Q } = X, cep = !!S.cep;
  const o = sahneO(S, X, {
    yari: 3.4, tepe: 3.4, yayDar: [-12, 7], bakisAyar: { u: 0.62, e: 0.14, d: 8.8, dik: { s: 0.5, e: 0.24, d: 11.5 } }, icMalzeme: () => M_(S.cep), yuru: [...P(1.6, 7.6), ...P(1.0, 4.4)],
    dolu: [Q(-A, A, -BB, BB)], alan: [["mezarlik", Q(-12, 9, -13, 1.2)], ["kaldirimZ", Q(-2.2, 5.6, -5.2, 6.4)]], agac: [["servi", ...P(-4.6, 0.6), 0.75], ["cinar", ...P(-6.4, -5.5), 0.75], ["cam", ...P(-1.5, -9.5), 0.8], ["cinar", ...P(5.6, -9.4), 0.7], ["servi", ...P(9.4, -7), 0.8]],
    serbest: (x, y) => { const [a, b] = ab(x, y); if (Math.abs(a) < A + 0.35 && Math.abs(b) < BB + 0.35) return false; if (a < -A && a > -8 && Math.abs(b - 1.9) < 0.5) return false; return undefined; }
  });
  o.ziyaret = () => [
    { yol: [W(6.2, 7.6, 2.1), W(5.0, 6.6, 1.85)], bak: W(0.3, 0.6, 1.4), ad: "Abdüssâdık Âmir bin Sâme Makamı", yazi: "Surların dibinden Eyüp'e inen yolun sağındaki mezarlıkta, üstü açık bir türbedir. Sahabeden olduğu rivayet edilir; hayatı hakkında bilgi yoktur." },
    { yol: [W(4.1, 3.4, 1.7), W(3.3, 0.7, 1.68)], bak: W(0, -0.1, 1.0), ad: "Parmaklık", yazi: "Taş ayakların arasını düğümlü demir parmaklıklar kapatır. 1790'da onarıldığı kaydedilir." },
    { yol: [W(3.2, 0.5, 2.4), W(2.4, 0.4, 3.2), W(1.6, 0.25, 3.3), W(1.3, 0.1, 1.95)], bak: W(-0.1, -0.1, 0.62), ad: "Lahit", yazi: "Yeşile boyalı lahdin yan yüzünde üç gülçe vardır. Üstündeki toprağa çiçek dikilmiştir; iki ucunda birer mezar taşı durur." },
    { yol: [W(1.6, 0.4, 3.3), W(2.6, 1.2, 3.2), W(2.9, 3.4, 2.3), W(1.4, 5.3, 1.75), W(0.35, 5.4, 1.7)], bak: W(0.2, 1.0, 1.6), ad: "Dua", yazi: "Burası makam olarak ziyaret edilir. İstanbul halkı bu yerleri eskiden beri belli günlerde ziyaret eder. Parmaklığın önünde bir Fâtiha okunur." }
  ];
  o.insan = () => [[...P(4.3, -1.7), X.g, P(0, -1.1), "dua", "amca", 1]];
  bosalt(S, o, [[-3.2, 9, -5.6, 12], [-9, -2, -1.5, 12]]);
  takimla(S, "sas", o, T_(["#cabfae"]), renk("#94897a"), 1790); const { r, T_: T } = o, { Y, sec, pano, yanlar, kutu } = T, [On, Sag, Arka, Sol] = yuzler(-A, A, -BB, BB);

  // Orta açıklığın omuzlu kemeri; öteki açıklıklar düz
  const omuz = ([a, b]) => { const q = 0.27, L = [[a, H0], [b, H0], [b, 1.98]]; for (let i = 1; i <= 7; i++) { const t = (i / 7) * (PI / 2); L.push([b - q * (1 - Math.cos(t)), 1.98 + 0.4 * Math.sin(t)]); } for (let i = 7; i >= 1; i--) { const t = (i / 7) * (PI / 2); L.push([a + q * (1 - Math.cos(t)), 1.98 + 0.4 * Math.sin(t)]); } L.push([a, 1.98]); return L; };
  const dort4 = ([a, b]) => D4(a, b, H0, H1);
  function yuz(M, i) {
    const L = M.l, kisa = i % 2 === 0, G = kisa ? ON : YAN, del = G.map((q, k) => (kisa && k === 1 ? omuz(q) : dort4(q))), dis = kisa ? [[0, -0.3], [L, -0.3], [L, H2], [2.62, H2], [2.62, HT], [0.98, HT], [0.98, H2], [0, H2]] : D4(0, L, -0.3, H2), kay = [0.1, 0.45, 0.7, 0.2][i], uv = (u, h) => [u / 4 + kay, h / 4], k = [1, 0.96, 0.94, 0.96][i];
    pano("sasTas", M, dis, 0, kar(R.tas, k), uv, del); pano("sasTas", M, dis, -KAL, kar(R.tas, k * 0.96), uv, del); for (const p of del) { yanlar("sasTas", M, cev(p), 0, -KAL, kar(R.tas, 0.9), (a, b) => [0, 0.1 + a / 4, 0, 0.1 + b / 4, 0.07, 0.1 + b / 4, 0.07, 0.1 + a / 4]); }
    // Kaidenin ince etek kademesi, harpuşta, derz çizgileri
    kutu("sasTas", M, L / 2, -0.2, L + 0.06, 0.28, 0, 0.035, kar(R.tas, k * 0.86)); const hp = (u0, u1, h) => { const n = Math.max(1, Math.round((u1 - u0) / 1.2)); for (let j = 0; j < n; j++) kutu("sasTas", M, u0 + ((j + 0.5) * (u1 - u0)) / n, h, (u1 - u0) / n - 0.006, 0.1, -KAL - 0.05, 0.06, kar(R.harp, 0.72 + r() * 0.16), 0.9); };
    if (kisa) { hp(-0.06, 1.0, H2); hp(2.6, L + 0.06, H2); hp(0.92, 2.68, HT); for (const u of [0.98, 2.62]) kutu("sasTas", M, u + (u < 1 ? 0.06 : -0.06), HT, 0.24, 0.19, -KAL - 0.03, 0.05, kar(R.harp, 0.72)); } else hp(0, L, H2);
    for (const [, b] of G.slice(0, 2)) for (const h of [H0, kisa ? 1.98 : H1]) kutu("sasKara", M, b + (kisa ? 0.16 : 0.15), h, kisa ? 0.32 : 0.3, 0.006, -0.001, 0.0015, kar(R.tas, 0.35)); for (const u of [0.2, L - 0.2]) kutu("sasKara", M, u, H1 + 0.02, 0.4, 0.006, -0.001, 0.0015, kar(R.tas, 0.35));
    G.forEach((q, g) => { const o1 = kisa && g === 1; lokma(S, M, q[0], q[1], H0, o1 ? 1.94 : H1, -0.13, { nx: kisa ? (o1 ? 6 : 4) : 7, ny: 10, q: 0.0125, c: R.demir, ad: "sasDemir" }); if (o1) for (let i = 1; i < 6; i++) { const u = q[0] + (i * (q[1] - q[0])) / 6; cubuk(S, "sasDemir", M(u, 1.9, -0.13), M(u, 2.08 + (i % 4 !== 1 ? 0.06 : 0), -0.13), 0.0125, R.demir, 5); } });
  }
  function lahit() {
    S.b("sasCakil").duz(Q(-A + KAL, A - KAL, -BB + KAL, BB - KAL).reverse(), null, X.g + 0.05, B1, 1);
    const w = 0.47, l = 1.14, h0 = 0.52, V = (a, b, h) => W(a, b - 0.05, h); { const [f, s, a, t] = yuzler(-w, w, -l - 0.05, l - 0.05); for (const M of [f, s, a, t]) { const uz = M.l > 1.5; pano(uz ? "sasGul" : "sasBoya", M, D4(0, M.l, 0, h0), 0, B1, uz ? (u, h) => [u / M.l, h / h0] : (u, h) => [u / 2.2, h / 0.55]); kutu("sasBoya", M, M.l / 2, h0, M.l + 0.05, 0.055, -0.16, 0.03, [0.92, 0.98, 0.95], 0.8); kutu("sasBoya", M, M.l / 2, 0, M.l + 0.04, 0.07, 0, 0.025, [0.8, 0.86, 0.82], 0.8); } }
    S.b("sasToprak").duz(Q(-w + 0.13, w - 0.13, -l + 0.08, l - 0.18).reverse(), null, X.g + h0 + 0.03, renk("#5a4838"), 4);
    // Ön uçta kalın, omuzlu ve yuvarlak başlı taş; arka uçta başlıklı silindir
    { const T0 = 1.52, e = 0.2, n = 14, E = [[-e, h0], [e, h0], [e * 1.06, T0 - 0.24]]; for (let i = 0; i <= n; i++) { const t = (i / n) * PI; E.push([Math.cos(t) * e * 1.06, T0 - 0.22 + 0.2 * Math.sin(t) ** 0.8 + 0.05 * (1 - Math.abs(Math.cos(t)))]); } E.push([-e * 1.06, T0 - 0.24]); const M = hat([0, 0.98], [1, 0.98]); for (const z of [0, -0.17]) pano("sasBoya", M, E, z, B1, (u, h) => [u / 1.5 + 0.4, h / 1.5]); yanlar("sasBoya", M, cev(E), 0, -0.17, [0.9, 0.95, 0.92], (a, b) => [0, a / 1.5, 0, b / 1.5, 0.12, b / 1.5, 0.12, a / 1.5]); }
    const p = P(0, -1.0); S.torna("sasBoya", p, [[0.185, X.g + h0], [0.175, X.g + 0.9], [0.185, X.g + 1.36], [0.2, X.g + 1.39], [0.205, X.g + 1.43]], cep ? 16 : 28, B1, 1, 0.6); ag(Y("Boya"), (i, j) => { const t = (i / 40) * 2 * PI, q = [0.205, 0.215, 0.19, 0.12, 0.004][j] * (1 + 0.035 * Math.cos(t * 10)); return [p[0] + Math.cos(t) * q, p[1] + Math.sin(t) * q, X.g + [1.43, 1.46, 1.495, 1.51, 1.515][j]]; }, 40, 4, B1, (i, j) => [i / 40, j * 0.05]);
    // Uçlardaki dalgalı kenar levhaları
    for (const [b, s] of [[1.09, 1], [-1.19, -1]]) { const n = 18, E = [[-w, h0]], M = hat([0, b], [1, b]); E.push([w, h0]); for (let i = 0; i <= n; i++) { const t = 1 - (2 * i) / n, k = Math.abs(t); E.push([t * w, h0 + 0.1 + 0.3 * (1 - k) ** 0.8 + 0.03 * Math.sin(k * PI * 3)]); } for (const z of [0, -0.06]) pano("sasBoya", M, E, z * s, B1, (u, h) => [u / 1.4 + 0.2, h]); yanlar("sasBoya", M, cev(E), 0, -0.06 * s, [0.95, 1, 0.97]); }
    // Etli yapraklı bitki: uzun, ince yapraklar
    { const O = Y("Ot"), N = cep ? 420 : 1300; for (let i = 0; i < N; i++) { const a = (r() - 0.5) * 0.66, b = -0.86 + r() * 1.62, t = r() * 6.283, q = 0.05 + r() * 0.08, h = 0.04 + r() * 0.13, z = h0 + 0.03 + r() * 0.05, c = kar(sec(R.yaprak), 0.7 + r() * 0.5), C = Math.cos(t), D = Math.sin(t), e = 0.0075; O.dort(V(a - D * e, b + C * e, z), V(a + D * e, b - C * e, z), V(a + C * q + D * e, b + D * q - C * e, z + h), V(a + C * q, b + D * q, z + h * 1.15), [0, 0, 1, 0, 1, 1, 0, 1], c); } }
    // Parmaklığa sarılan sarmaşık
    for (const [M, u, h1, n] of [[Sag, 0.9, 1.95, 620], [Sag, 2.4, 1.15, 260], [On, 2.88, 1.45, 260], [On, 0.71, 1.75, 300], [Sol, 2.6, 1.7, 460]]) { const nr = M === Sag ? X.t : M === Sol ? X.t.map((v) => -v) : X.n, D = Array.from({ length: 5 }, (_, i) => [(i - 2) * 0.09 + (r() - 0.5) * 0.08, 0.55 + r() * 0.45, r() * 6]), Yr = ([e, k, f], t) => [u + e * (1 + t * 0.9) + 0.07 * Math.sin(t * 5 + f), H0 + t * k * (h1 - H0), -0.17 - 0.05 * Math.sin(t * 4 + f)]; for (const d of D) { let e = null; for (let t = 0; t <= 8; t++) { const k = M(...Yr(d, t / 8)); if (e) cubuk(S, "sasAhsap", e, k, 0.006, renk("#57462f"), 4); e = k; } } yaprakla(S, "sasOt", (z) => { const q = Yr(D[(z() * 5) | 0], z() ** 0.8), g = 0.07 + 0.05 * Math.sin(q[1] * 9 + u); const lm = M === On ? 0.22 : 0.5; return [M(Math.max(u - lm, Math.min(u + lm, q[0] + (z() - 0.5) * 2 * g)), q[1] + (z() - 0.5) * 0.1, q[2] - 0.06 + z() * 0.12), nr]; }, n, r, R.sarmasik, 0.042, 1); }
  }
  function cevre() {
    S.b("sasKaro").duz(Q(-2.2, 5.6, -5.2, 6.4).reverse(), null, X.g + 0.004, B1, 4);
    { const p = D4(2.42, 3.44, 2.1, 2.5); pano("sasLevha", On, p, 0.05, B1, (u, h) => [(u - 2.42) / 1.02, (h - 2.1) / 0.4]); yanlar("sasDuz", On, cev(p), 0.05, 0, R.mermer); for (const u of [2.47, 3.39]) cubuk(S, "sasDemir", On(u, 2.3, 0.05), On(u, 2.3, 0.06), 0.014, R.kara, 7); }
    // Solda alçak duvar üstünde demir parmaklık: ardı mezarlık
    { const M = hat([-7.6, 1.95], [-A, 1.95]), l = M.l; yuzey(Y("Tas"), M, 0, l, -0.2, 0.52, 0, (u, h) => kar(R.duvar, 0.8 + 0.2 * h), { ad: 0.6 }); yuzey(Y("Tas"), hat([-A, 1.65], [-7.6, 1.65]), 0, l, -0.2, 0.52, 0, () => R.duvar, { ad: 0.8 }); kutu("sasTas", M, l / 2, 0.52, l, 0.08, -0.36, 0.05, kar(R.harp, 0.85)); for (let i = 0; i <= Math.round(l / 0.15); i++) { const u = Math.min(l - 0.02, i * 0.15); cubuk(S, "sasDemir", M(u, 0.6, -0.15), M(u, 1.62, -0.15), 0.011, R.kara, 5); cubuk(S, "sasDemir", M(u, 1.62, -0.15), M(u, 1.72, -0.15), 0.018, R.kara, 4); } for (const h of [0.72, 1.5]) cubuk(S, "sasDemir", M(0, h, -0.15), M(l, h, -0.15), 0.015, R.kara, 5); for (const u of [1.9, 3.8, l - 0.05]) cubuk(S, "sasDemir", M(u, 0.55, -0.15), M(u, 1.85, -0.15), 0.028, R.kara, 7); }
    const tip = ["levha", "silindir", "levha", "sekiz", "levha", "dort"]; for (let i = 0; i < (cep ? 22 : 44); i++) { const a = -9 + r() * 17, b = -11 + r() * 12; if ((a > -2.6 && b > -5.6) || (a > 5 && b > -3)) continue; dikTas(S, "sasDuz", P(a, b), X.g, [Math.cos(0.2), Math.sin(0.2)], { tip: tip[i % 6], H: 0.6 + r() * 0.65, w: 0.1 + r() * 0.05, c: sec(R.mezar), r, cep }); }
    cimen(S, "sasOt", (a, b) => W(a, b, 0), 520, (z) => { const a = -9 + z() * 16, b = -10 + z() * 11.5; return a > -2.3 && b > -5.2 ? null : [a, b]; }, r, R.ot, [0.07, 0.2]); yaprakla(S, "sasOt", (z) => { const t = z() * 6.283, q = 0.42 * Math.sqrt(z()), h = z() * 0.85; return [W(-3.0 + Math.cos(t) * q, 2.7 + Math.sin(t) * q, h), [Math.cos(t), Math.sin(t)]]; }, 700, r, R.yaprak, 0.055, 1);
  }
  o.yap = () => { [On, Sag, Arka, Sol].forEach(yuz); lahit(); cevre(); };
  return o;
}
