// ABDÜSSÂDIK ÂMİR BİN SÂME MAKAMI (Eğrikapı): mezarlık içinde üstü açık, demir parmaklıklı küçük taş türbe ve yeşil boyalı lahit.
// Dayanak: Commons'ta Ahmet Yurtbakan'ın 1 Kasım 2025 tarihli iki fotoğrafı (CC BY-SA 4.0).
// Tahminler: ölçüler lahdin boyundan, yön fotoğraftaki gölgeden ve saatinden; sol ve arka yüz, görünen yüzlerin eşi sayıldı. Taşlarda okunur bir yazı görünmediği için yazı konmadı.
import { doku, rasgele, tuval } from "./dokular.js";
import { isle } from "./foto.js";
import { cubuk } from "./hudayi.js";
import { ag } from "./uc-kumbetler-orgu.js";
import { malzeme, yarim, levhaM, kar, PI } from "./cimcime-ortak.js";
import { Mt, T_, sivaD } from "./bursevi-hayrani-doku.js";
import { dikTas } from "./fatma-hanim-ortak.js";
import { lekele } from "./fatih.js";
import { renk } from "./yapi.js";
import { D4, B1, cev, eksen, sahneO, bosalt, takimla, yaprakla, cimen, yuzey } from "./sahabe-ortak.js";
import { cevre30, YES } from "./cevre30.js";

const R = { tas: renk("#d0bda9"), harp: renk("#998f86"), demir: renk("#3c4a42"), kara: renk("#1d1f1f"), yesil: renk("#2f6a54"), mermer: renk("#dedcd6"), duvar: renk("#b3aa9a"), bitki: T_(["#6f8c52", "#7f9c5c", "#5c7a48", "#8fa866"]), yaprak: T_(["#4f7a34", "#6a9444", "#3e642b", "#85a955"]), sarmasik: T_(["#35552a", "#456b31", "#587f3a"]), mezar: T_(["#c4c3bd", "#d2d1cb", "#b3b2ab"]), ot: T_(["#5f7d38", "#74904a"]) };
const A = 1.65, BB = 2.5, H0 = 0.4, H1 = 2.27, H2 = 2.62, HT = 3.0, KAL = 0.26, HK = 2.27, PAH = 0.09; // kaide üstü, yan açıklık üstü, kiriş üstü, ortadaki yüksek alın
const ON = [[0.29, 0.82], [1.05, 2.2], [2.43, 2.98]], YAN = [[0.29, 1.62], [1.87, 3.07], [3.38, 4.6]];

// Düzgün yontulmuş açık taş; üstte siyah yağmur isi, dipte nem. Tuval 4 m'dir, alt kenar kaide dibi
const tasT = () => { const n = 1024, [c, x] = tuval(n, n), r = rasgele(1790), m = n / 4; x.fillStyle = "#f1ede6"; x.fillRect(0, 0, n, n); lekele(x, n, n, 1791, 0.14);
  for (let i = 0; i < 9000; i++) { x.fillStyle = r() < 0.6 ? "rgba(90,76,62,.14)" : "rgba(255,255,250,.2)"; x.fillRect(r() * n, r() * n, 1 + r() * 3, 1 + r() * 2); }
  for (let i = 0; i < 90; i++) { const X = r() * n, w = 10 + r() * 70, Y = n - (HT + 0.1) * m + r() * 60, l = 60 + r() ** 2 * 190, a = 0.1 + r() * 0.32; for (const o of [0, -n]) { const g = x.createLinearGradient(0, Y, 0, Y + l); g.addColorStop(0, `rgba(42,40,44,${a})`); g.addColorStop(0.5, `rgba(52,48,50,${a * 0.7})`); g.addColorStop(1, "rgba(52,48,50,0)"); x.fillStyle = g; x.fillRect(X + o, Y, w, l); } }
  // Yan yüzlerde harpuştanın altından inen koyu is ve su izleri
  for (let i = 0; i < 120; i++) { const X = r() * n, w = 6 + r() ** 2 * 60, Y = n - (H2 + 0.02) * m, l = 40 + r() ** 2 * 170, a = 0.16 + r() * 0.36; for (const o of [0, -n]) { const g = x.createLinearGradient(0, Y, 0, Y + l); g.addColorStop(0, `rgba(44,41,48,${a})`); g.addColorStop(0.45, `rgba(56,50,56,${a * 0.75})`); g.addColorStop(1, "rgba(60,54,58,0)"); x.fillStyle = g; x.beginPath(); x.moveTo(X + o, Y); x.lineTo(X + o + w, Y); x.quadraticCurveTo(X + o + w * 0.85, Y + l * 0.8, X + o + w * 0.5, Y + l); x.quadraticCurveTo(X + o + w * 0.15, Y + l * 0.8, X + o, Y); x.fill(); } }
  for (let i = 0; i < 40; i++) { const X = r() * n, q = 30 + r() * 80, Y = n - r() * 0.35 * m; for (const o of [0, -n]) { const g = x.createRadialGradient(X + o, Y, 0, X + o, Y, q); g.addColorStop(0, "rgba(84,74,62,.18)"); g.addColorStop(1, "rgba(84,74,62,0)"); x.fillStyle = g; x.fillRect(X + o - q, Y - q, 2 * q, 2 * q); } }
  return c; };
const levhaT = () => { const [c, x] = tuval(512, 224); x.fillStyle = "#e4e2dd"; x.fillRect(0, 0, 512, 224); lekele(x, 512, 224, 1792, 0.1); x.fillStyle = "#33302f"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = "700 52px Arial, sans-serif"; if ("letterSpacing" in x) x.letterSpacing = "5px"; x.fillText("Hz. ABDUSSADIK", 262, 76, 340); x.fillText("AMİR İBN–İ SAME", 262, 150, 400); return c; };
// Yeşil boyalı mermer: dökülen boya altından açık yeşil; uzun yüzde üç gülçe
const boyaT = (gul) => { const w = gul ? 1024 : 512, h = gul ? 200 : 512, [c, x] = tuval(w, h), r = rasgele(1793); x.fillStyle = "#34523f"; x.fillRect(0, 0, w, h); lekele(x, w, h, 1794, 0.22); for (let i = 0; i < 520; i++) { x.fillStyle = r() < 0.55 ? `rgba(84,142,116,${0.18 + r() * 0.5})` : `rgba(26,52,44,${0.12 + r() * 0.25})`; x.beginPath(); const X = r() * w, Y = r() < 0.5 ? r() * h : (r() < 0.5 ? r() * 40 : h - r() * 40), q = 1 + r() ** 3 * 13; for (let k = 0; k < 13; k++) { const a = (k / 13) * 6.283, e = q * (0.35 + 1.2 * r()); x.lineTo(X + Math.cos(a) * e * 1.2, Y + Math.sin(a) * e); } x.fill(); } if (gul) for (const X of [209, 486, 766]) for (const [k, a, z] of [[1.5, "rgba(16,34,27,.6)", 3], [0, "rgba(104,150,126,.42)", 1.6]]) { x.strokeStyle = a; x.lineWidth = z; for (const q of [56, 51]) { x.beginPath(); x.arc(X + k, 104 + k, q, 0, 7); x.stroke(); } for (const [q, n, y] of [[38, 16, 9], [26, 12, 8], [15, 8, 6]]) for (let i = 0; i < n; i++) { const t = ((i + (q === 26 ? 0.5 : 0)) / n) * 6.2832; x.beginPath(); x.ellipse(X + k + Math.cos(t) * q, 104 + k + Math.sin(t) * q, 10, y * 0.75, t, 0, 7); x.stroke(); } x.beginPath(); x.arc(X + k, 104 + k, 5, 0, 7); x.stroke(); } return c; };
const cakilT = () => { const n = 512, [c, x] = tuval(n, n), r = rasgele(1795); x.fillStyle = "#8f8b83"; x.fillRect(0, 0, n, n); for (let i = 0; i < 620; i++) { const X = r() * n, Y = r() * n, a = 13 + r() * 11, t = r() * 3, v = 205 + r() * 48; for (const o of [0, -n, n]) for (const p of [0, -n, n]) { if (X + o < -20 || X + o > n + 20 || Y + p < -20 || Y + p > n + 20) continue; x.fillStyle = "rgba(60,56,52,.45)"; x.beginPath(); x.ellipse(X + o + 2, Y + p + 3, a, a * 0.62, t, 0, 7); x.fill(); x.fillStyle = `rgb(${v | 0},${(v * 0.985) | 0},${(v * 0.96) | 0})`; x.beginPath(); x.ellipse(X + o, Y + p, a, a * 0.62, t, 0, 7); x.fill(); } } return c; };
// Bahçenin karo döşemesi: kırık taş parçalı pembe ve boz karolar
const karoT = () => { const n = 1024, [c, x] = tuval(n, n), r = rasgele(1796), K = 6, k = n / K; for (let j = 0; j < K; j++) for (let i = 0; i < K; i++) { x.fillStyle = (j === 2 || (j === 5 && i > 2)) ? "#a4807b" : ["#8d8686", "#958d8b", "#878182"][(r() * 3) | 0]; x.fillRect(i * k, j * k, k, k); } for (let i = 0; i < 26000; i++) { x.fillStyle = r() < 0.6 ? `rgba(232,226,218,${0.3 + r() * 0.55})` : `rgba(96,84,84,${0.15 + r() * 0.3})`; const q = 1 + r() * 2.8; x.beginPath(); x.ellipse(r() * n, r() * n, q, q * 0.7, r() * 3, 0, 7); x.fill(); } x.strokeStyle = "rgba(84,76,74,.7)"; x.lineWidth = 2.5; for (let i = 0; i <= K; i++) { x.beginPath(); x.moveTo(i * k, 0); x.lineTo(i * k, n); x.moveTo(0, i * k); x.lineTo(n, i * k); x.stroke(); } lekele(x, n, n, 1797, 0.2); return c; };
const M_ = (cep) => malzeme("sas", cep, () => { const Y = yarim(cep); return {
  sasTas: isle(Mt({ map: doku(Y(tasT())), roughness: 0.95 }), "puruzlu", { uv: [4, 4], guc: 0.55, kabart: 1, doy: 0.05 }), sasLevha: levhaM(levhaT(), cep), sasGul: levhaM(boyaT(1), cep, { roughness: 0.62 }), sasBoya: Mt({ map: doku(boyaT(0)), roughness: 0.5 }),
  sasCakil: Mt({ map: doku(Y(cakilT())), roughness: 0.7 }), sasKaro: isle(Mt({ map: doku(Y(karoT())), roughness: 0.9 }), "puruzlu", { uv: [4, 4], guc: 0.3, kabart: 0.5, doy: 0.04 }), sasToprak: Mt({ map: doku(sivaD(1798, 0.3)), roughness: 1 })
}; });

export function abdussadik(S) {
  const X = eksen(S, [0, 0], 225, [7, 6]), { P, W, ab, hat, yuzler, Q } = X, cep = !!S.cep;
  const o = sahneO(S, X, {
    yari: 3.4, tepe: 3.4, yayDar: [-12, 7], bakisAyar: { u: 0.62, e: 0.11, d: 7.2, dik: { s: 0.5, e: 0.24, d: 11.5 } }, icMalzeme: () => M_(S.cep), yuru: [...P(1.6, 7.6), ...P(1.0, 4.4)],
    dolu: [Q(-A, A, -BB, BB)], alan: [["mezarlik", Q(-12, 9, -13, 1.2)], ["kaldirimZ", Q(-0.62, 5.6, -5.2, 6.4)], ["mezarlik", Q(-9, -0.62, 2.5, 6.4)]], agac: [["cam", ...P(-1.35, 4.0), 0.95], ["servi", ...P(-5.2, 0.4), 0.95], ["cam", ...P(-4.4, -3.4), 1], ["cinar", ...P(-7.4, -6), 0.85], ["cinar", ...P(-1.6, -8.2), 0.8], ["cam", ...P(3.1, -9.6), 0.95], ["cinar", ...P(5.4, -8.2), 0.75], ["servi", ...P(8.8, -7), 0.9], ["cinar", ...P(-9.5, 1), 0.8]],
    serbest: (x, y) => { const [a, b] = ab(x, y); if (Math.abs(a) < A + (a > 0 ? 0.12 : 0.35) && Math.abs(b) < BB + 0.35) return false; if (a < -0.4 && a > -8 && b > 2.2 && b < 6.6) return false; return undefined; }
  });
  o.ziyaret = () => [
    { yol: [W(6.2, 7.6, 2.1), W(5.0, 6.6, 1.85)], bak: W(0.3, 0.6, 1.4), ad: "Abdüssâdık Âmir bin Sâme Makamı", yazi: "Surların dibinden Eyüp'e inen yolun sağındaki mezarlıkta, üstü açık bir türbedir. Sahabeden olduğu rivayet edilir; hayatı hakkında bilgi yoktur." },
    { yol: [W(4.1, 3.4, 1.7), W(3.3, 0.7, 1.68)], bak: W(0, -0.1, 1.0), ad: "Parmaklık", yazi: "Taş ayakların arasını düğümlü demir parmaklıklar kapatır. 1790'da onarıldığı kaydedilir." },
    { yol: [W(2.7, 0.4, 1.68), W(1.86, 0.03, 1.66), W(1.59, 0.03, 1.64)], bak: W(-0.1, 0.3, 0.75), ad: "Lahit", yazi: "Parmaklığın arasından yeşile boyalı lahit ve yan yüzündeki üç gülçe görünür. Üstündeki toprağa çiçek dikilmiştir; iki ucunda birer mezar taşı durur." },
    { yol: [W(2.6, 0.6, 1.68), W(2.9, 3.4, 1.68), W(1.4, 5.3, 1.7), W(0.35, 5.4, 1.7)], bak: W(0.2, 1.0, 1.6), ad: "Dua", yazi: "Burası makam olarak ziyaret edilir. İstanbul halkı bu yerleri eskiden beri belli günlerde ziyaret eder. Parmaklığın önünde bir Fâtiha okunur." }
  ];
  o.insan = () => [[...P(4.3, -1.7), X.g, P(0, -1.1), "dua", "amca", 1]];
  bosalt(S, o, [[-3.2, 9, -5.6, 12], [-9, -2, -1.5, 12]]);
  takimla(S, "sas", o, T_(["#cabfae"]), renk("#94897a"), 1790); const { r, T_: T } = o, { Y, sec, pano, yanlar, kutu } = T, [On, Sag, Arka, Sol] = yuzler(-A, A, -BB, BB);

  // Orta açıklığın omuzlu kemeri; öteki açıklıklar düz
  const omuz = ([a, b]) => { const q = 0.36, L = [[a, H0], [b, H0], [b, HK]]; for (let i = 1; i <= 7; i++) { const t = (i / 7) * (PI / 2); L.push([b - q * (1 - Math.cos(t)), HK + 0.33 * Math.sin(t)]); } for (let i = 7; i >= 1; i--) { const t = (i / 7) * (PI / 2); L.push([a + q * (1 - Math.cos(t)), HK + 0.33 * Math.sin(t)]); } L.push([a, HK]); return L; };
  const dort4 = ([a, b]) => D4(a, b, H0, H1);
  // Kesişmelerinde köşeli düğüm bulunan demir parmaklık
  function demir(M, x0, x1, h0, h1, nx, ny) {
    const X = Array.from({ length: nx - 1 }, (_, i) => x0 + ((x1 - x0) * (i + 1)) / nx), H = Array.from({ length: ny - 1 }, (_, j) => h0 + ((h1 - h0) * (j + 0.8)) / (ny - 0.6)); for (const u of X) cubuk(S, "sasDemir", M(u, h0, -0.13), M(u, h1, -0.13), 0.0125, R.demir, 6); for (const h of H) { cubuk(S, "sasDemir", M(x0, h, -0.13), M(x1, h, -0.13), 0.0125, R.demir, 6); for (const u of [x0, x1]) cubuk(S, "sasDemir", M(u, h, -0.13), M(u + (u === x0 ? 0.03 : -0.03), h, -0.13), 0.021, R.demir, 6); }
    for (const u of X) for (const h of H) { const q = 0.042, E = [[u - q, h], [u, h - q], [u + q, h], [u, h + q]]; for (const z of [-0.107, -0.153]) pano("sasDemir", M, E, z, kar(R.demir, z > -0.12 ? 1.15 : 1)); if (!cep) yanlar("sasDemir", M, cev(E), -0.107, -0.153, R.demir); }
  }
  function yuz(M, i) {
    const L = M.l, kisa = i % 2 === 0, G = kisa ? ON : YAN, t0 = 0.86, t1 = L - 0.86, del = G.map((q, k) => (kisa && k === 1 ? omuz(q) : dort4(q))), UST = kisa ? [[L, H2], [t1, H2], [t1, HT], [t0, HT], [t0, H2], [0, H2]] : [[L, H2], [0, H2]], ic = [[0, -0.3], [L, -0.3], ...UST], p0 = 0.43, p1 = 2.12, e = 0.08;
    // Köşeler kaidenin üstünden kiriş altına kadar pahlı
    const dis = [[0, -0.3], [L, -0.3], [L, p0], [L - PAH, p0 + e], [L - PAH, p1 - e], [L, p1], ...UST, [0, p1], [PAH, p1 - e], [PAH, p0 + e], [0, p0]], kay = [0.1, 0.45, 0.7, 0.2][i], uv = (u, h) => [u / 4 + kay, h / 4], k = [1, 0.96, 0.94, 0.96][i], N = [On, Sag, Arka, Sol][(i + 1) % 4];
    pano("sasTas", M, dis, 0, kar(R.tas, k), uv, del); pano("sasTas", M, ic, -KAL, kar(R.tas, k * 0.96), uv, del); for (const p of del) { yanlar("sasTas", M, cev(p), 0, -KAL, kar(R.tas, 0.9), (a, b) => [0, 0.1 + a / 4, 0, 0.1 + b / 4, 0.07, 0.1 + b / 4, 0.07, 0.1 + a / 4]); }
    { const c = kar(R.tas, 1.06), a = (h) => M(L - PAH, h), b = (h) => N(PAH, h), B = S.b("sasTas"); for (let j = 0; j < 4; j++) { const h0 = p0 + e + ((p1 - p0 - 2 * e) * j) / 4, h1 = p0 + e + ((p1 - p0 - 2 * e) * (j + 1)) / 4; B.dort(a(h0), b(h0), b(h1), a(h1), [0, h0 / 4, 0.03, h0 / 4, 0.03, h1 / 4, 0, h1 / 4], c); } B.dort(M(L, p0), b(p0 + e), a(p0 + e), a(p0 + e), [0, 0.1, 0.02, 0.13, 0, 0.13, 0, 0.13], c); B.dort(a(p1 - e), b(p1 - e), M(L, p1), M(L, p1), [0, 0.5, 0.02, 0.5, 0.02, 0.53, 0, 0.53], c); }
    // Harpuşta, derz çizgileri
    const hp = (u0, u1, h) => { const n = Math.max(1, Math.round((u1 - u0) / 1.2)); for (let j = 0; j < n; j++) kutu("sasTas", M, u0 + ((j + 0.5) * (u1 - u0)) / n, h, (u1 - u0) / n - 0.006, 0.125, -KAL - 0.03, 0.085, kar(R.harp, 0.72 + r() * 0.16), 0.9); };
    if (kisa) { hp(-0.035, t0, H2); hp(t1, L + 0.035, H2); hp(t0, t1, HT); for (const u of [t0 + 0.02, t1 - 0.02]) kutu("sasTas", M, u, H2, 0.05, HT + 0.15 - H2, -KAL - 0.035, 0.04, kar(R.harp, 0.74)); } else hp(0, L, H2);
    for (const [, b] of G.slice(0, 2)) for (const h of [H0, H1]) kutu("sasKara", M, b + (kisa ? 0.115 : 0.14), h, kisa ? 0.23 : 0.28, 0.006, -0.001, 0.0015, kar(R.tas, 0.35)); for (const u of [0.145, L - 0.145]) kutu("sasKara", M, u, H1 + 0.02, 0.29, 0.006, -0.001, 0.0015, kar(R.tas, 0.35));
    G.forEach((q, g) => { const o1 = kisa && g === 1; demir(M, q[0], q[1], H0, H1, kisa ? (o1 ? 7 : 3) : 7, 10); if (o1) for (let i = 1; i < 7; i++) { const u = q[0] + (i * (q[1] - q[0])) / 7; cubuk(S, "sasDemir", M(u, H1 - 0.04, -0.13), M(u, H1 + (i % 2 ? 0.1 : 0.16), -0.13), 0.0125, R.demir, 5); } });
  }
  function lahit() {
    S.b("sasCakil").duz(Q(-A + KAL, A - KAL, -BB + KAL, BB - KAL).reverse(), null, X.g + 0.05, B1, 1);
    // Ölçüler ikinci fotoğraftan: lahit öne yakın durur
    const w = 0.34, l = 1.1, h0 = 0.43, K = 0.5, V = (a, b, h) => W(a, K + b, h); { const Y4 = yuzler(-w, w, K - l, K + l); for (const M of Y4) { const uz = M.l > 1.5; pano(uz ? "sasGul" : "sasBoya", M, D4(0, M.l, 0, h0 - 0.045), 0, B1, uz ? (u, h) => [u / M.l, h / h0] : (u, h) => [u / 1.4, h / 1.4]); kutu("sasBoya", M, M.l / 2, h0 - 0.045, M.l, 0.045, -0.12, 0.012, [1.02, 1.1, 1.08], 0.8); if (uz) for (const u of [0.21, M.l - 0.21]) kutu("sasKara", M, u, 0, 0.008, h0 - 0.045, 0, 0.0015, renk("#17231d")); } }
    S.b("sasToprak").duz(Q(-w + 0.1, w - 0.1, K - l + 0.3, K + l - 0.2).reverse(), null, X.g + h0 - 0.01, renk("#4d3c2e"), 4); for (const [b0, b1] of [[K - l, K - l + 0.31], [K + l - 0.21, K + l]]) S.b("sasBoya").duz(Q(-w, w, b0, b1).reverse(), null, X.g + h0 + 0.001, [0.95, 1, 0.98], 1.4);
    // Ön uçta kalın, omuzları kavisli ve tepesi sivri taş; arka uçta dilimli başlıklı silindir
    { const e = 0.185, E = [[-e, h0], [e, h0]], b = K + l - 0.045; for (const [u, h] of [[1.04, 1.24], [1.02, 1.3], [0.9, 1.355], [0.66, 1.4], [0.42, 1.425], [0.2, 1.445], [0, 1.47]]) E.push([u * e, h]); for (const [u, h] of [[0.2, 1.445], [0.42, 1.425], [0.66, 1.4], [0.9, 1.355], [1.02, 1.3], [1.04, 1.24]]) E.push([-u * e, h]); const M = hat([0, b], [1, b]); for (const z of [0, -0.15]) pano("sasBoya", M, E, z, [0.8, 0.88, 0.9], (u, h) => [u / 1.5 + 0.4, h / 1.5]); yanlar("sasBoya", M, cev(E), 0, -0.15, [0.95, 1, 0.94], (a, b) => [0, a / 1.5, 0, b / 1.5, 0.12, b / 1.5, 0.12, a / 1.5]); }
    const p = P(0, K - l + 0.24), G = X.g; S.torna("sasBoya", p, [[0.158, G + h0], [0.163, G + 0.8], [0.17, G + 1.2], [0.176, G + 1.29], [0.17, G + 1.305], [0.166, G + 1.31]], cep ? 18 : 32, B1, 1, 0.6); ag(Y("Boya"), (i, j) => { const t = (i / 60) * 2 * PI, q = [0.168, 0.182, 0.17, 0.125, 0.004][j] * (1 + (j ? 0.045 : 0) * (Math.abs(Math.cos(t * 6)) - 0.5)); return [p[0] + Math.cos(t) * q, p[1] + Math.sin(t) * q, G + [1.305, 1.33, 1.365, 1.385, 1.392][j]]; }, 60, 4, B1, (i, j) => [i / 60, j * 0.05]);
    // Uçlardaki dalgalı kenar levhaları
    for (const [b, s] of [[K + l, 1], [K - l, -1]]) { const n = 26, E = [[-w, h0 - 0.02], [w, h0 - 0.02]], M = hat([0, b], [1, b]); for (let i = 0; i <= n; i++) { const t = 1 - (2 * i) / n, k = Math.abs(t); E.push([t * w, h0 + 0.03 + 0.3 * (1 - k) ** 0.75 + 0.022 * Math.sin(k * PI * 5)]); } for (const z of [0, -0.045]) pano("sasBoya", M, E, z * s, B1, (u, h) => [u / 1.4 + 0.2, h / 1.4]); yanlar("sasBoya", M, cev(E), 0, -0.045 * s, [0.95, 1.05, 1]); }
    // Etli yapraklı bitki: uzun, ince yapraklar
    { const O = Y("Ot"), N = cep ? 750 : 2300; const OB = Array.from({ length: 150 }, () => [(r() - 0.5) * 0.42, -0.72 + r() * 1.56, r() * 0.06, 0.7 + r() * 0.5]); for (let i = 0; i < N; i++) { const [oa, ob, oz, ok] = OB[i % OB.length], a = oa, b = ob, t = r() * 6.283, q = 0.03 + r() * 0.07, h = 0.03 + r() * 0.14, z = h0 + oz, c = kar(sec(R.bitki), ok * (0.8 + r() * 0.4)), C = Math.cos(t), D = Math.sin(t), e = 0.0075; O.dort(V(a - D * e, b + C * e, z), V(a + D * e, b - C * e, z), V(a + C * q + D * e, b + D * q - C * e, z + h), V(a + C * q, b + D * q, z + h * 1.15), [0, 0, 1, 0, 1, 1, 0, 1], c); } }
    // Parmaklığa sarılan sarmaşık
    for (const [M, u, h1, n] of [[Sag, 0.9, 1.95, 620], [Sag, 2.4, 1.15, 260], [On, 2.7, 1.25, 170], [On, 0.56, 1.9, 340], [Sol, 2.6, 1.7, 460]]) { const nr = M === Sag ? X.t : M === Sol ? X.t.map((v) => -v) : X.n, D = Array.from({ length: 5 }, (_, i) => [(i - 2) * 0.09 + (r() - 0.5) * 0.08, 0.55 + r() * 0.45, r() * 6]), Yr = ([e, k, f], t) => [u + e * (1 + t * 0.9) + 0.07 * Math.sin(t * 5 + f), H0 + t * k * (h1 - H0), -0.17 - 0.05 * Math.sin(t * 4 + f)]; for (const d of D) { let e = null; for (let t = 0; t <= 8; t++) { const k = M(...Yr(d, t / 8)); if (e) cubuk(S, "sasAhsap", e, k, 0.006, renk("#57462f"), 4); e = k; } } yaprakla(S, "sasOt", (z) => { const q = Yr(D[(z() * 5) | 0], z() ** 0.8), g = 0.07 + 0.05 * Math.sin(q[1] * 9 + u); const lm = M === On ? 0.22 : 0.5; return [M(Math.max(u - lm, Math.min(u + lm, q[0] + (z() - 0.5) * 2 * g)), q[1] + (z() - 0.5) * 0.1, q[2] - 0.06 + z() * 0.12), nr]; }, n * 1.5, r, R.sarmasik, 0.03, 1); }
  }
  function cevre() {
    for (const q of [[-0.62, 5.6, -5.2, 6.4], [-A - 0.2, -0.62, -5.2, 3.12]]) S.b("sasKaro").duz(Q(...q).reverse(), null, X.g + 0.004, B1, 4);
    // Soldaki tarh: kızıl bordür, toprak, çalı
    S.b("sasToprak").duz(Q(-4.2, -0.68, 2.62, 6.4).reverse(), null, X.g + 0.02, renk("#6d5d4a"), 3); for (const [p, q] of [[[-0.62, 3.12], [-0.62, 6.4]], [[-1.42, 3.12], [-0.62, 3.12]]]) { const M = hat(p, q); for (let i = 0, n = Math.round(M.l / 0.55); i < n; i++) kutu("sasTas", M, ((i + 0.5) * M.l) / n, 0, M.l / n - 0.012, 0.075, -0.09, 0, kar(renk("#8c5a50"), 0.85 + r() * 0.25)); }
    yaprakla(S, "sasOt", (z) => { const h = 0.05 + z() * 1.15, t = z() * 6.283, q = (0.26 - 0.13 * h) * Math.sqrt(z()); return [W(-0.92 + Math.cos(t) * q, 3.72 + Math.sin(t) * q, h), [Math.cos(t), Math.sin(t)]]; }, 620, r, T_(["#6f9a3c", "#86b04a", "#527c30"]), 0.05, 1); yaprakla(S, "sasOt", (z) => { const t = z() * 6.283, q = 0.62 * Math.sqrt(z()), h = 0.5 * z() * (1 - q); return [W(-1.7 + Math.cos(t) * q * 1.3, 4.7 + Math.sin(t) * q * 1.6, h), [Math.cos(t), Math.sin(t)]]; }, 900, r, R.sarmasik, 0.045, 1);
    // Arkada, döşemenin bittiği yerde yassı kaya ile devrik taşlar
    ag(Y("Tas"), (i, j) => { const u = i / 22, v = j / 6, e = Math.sin(Math.min(1, u * 6, (1 - u) * 6) * 1.571); return W(1.75 + u * 3.6, -4.15 - u * 0.35 - v * 1.3 + 0.1 * Math.sin(u * 17), e * (0.42 * Math.sin(Math.min(1, v * 3.2) * 1.571) + 0.05 * Math.sin(u * 23 + v * 4) + 0.04 * Math.sin(u * 41)) - 0.02); }, 22, 6, renk("#a3968d"), (i, j) => [i * 0.12, j * 0.12]);
    for (const [a, b, H, tp] of [[2.0, -5.0, 0.62, "silindir"], [1.6, -5.45, 1.15, "levha"], [1.15, -5.6, 1.3, "levha"], [0.6, -5.5, 0.9, "silindir"]]) dikTas(S, "sasDuz", P(a, b), X.g, [Math.cos(0.3), Math.sin(0.3)], { tip: tp, H, w: 0.14, c: sec(R.mezar), r, cep });
    { const p = D4(2.41, 3.07, 2.3, 2.57); pano("sasLevha", On, p, 0.05, B1, (u, h) => [(u - 2.41) / 0.66, (h - 2.3) / 0.27]); yanlar("sasDuz", On, cev(p), 0.05, 0, R.mermer); for (const u of [2.445, 3.035]) cubuk(S, "sasDemir", On(u, 2.435, 0.05), On(u, 2.435, 0.055), 0.008, R.kara, 7); }
    // Solda alçak duvar üstünde demir parmaklık: ardı mezarlık
    { const M = hat([-7.6, 3.05], [-A + 0.12, 2.6]), l = M.l; yuzey(Y("Tas"), M, 0, l, -0.2, 0.52, 0, (u, h) => kar(R.duvar, 0.8 + 0.2 * h), { ad: 0.6 }); yuzey(Y("Tas"), hat([-A + 0.12, 2.3], [-7.6, 2.75]), 0, l, -0.2, 0.52, 0, () => R.duvar, { ad: 0.8 }); kutu("sasTas", M, l / 2, 0.52, l, 0.08, -0.36, 0.05, kar(R.harp, 0.85)); for (let i = 0; i <= Math.round(l / 0.15); i++) { const u = Math.min(l - 0.02, i * 0.15); cubuk(S, "sasDemir", M(u, 0.6, -0.15), M(u, 1.62, -0.15), 0.011, R.kara, 5); cubuk(S, "sasDemir", M(u, 1.62, -0.15), M(u, 1.72, -0.15), 0.018, R.kara, 4); } for (const h of [0.72, 1.5]) cubuk(S, "sasDemir", M(0, h, -0.15), M(l, h, -0.15), 0.015, R.kara, 5); for (const u of [1.9, 3.8, l - 0.05]) cubuk(S, "sasDemir", M(u, 0.55, -0.15), M(u, 1.85, -0.15), 0.028, R.kara, 7); }
    const tip = ["levha", "silindir", "levha", "sekiz", "levha", "dort"]; for (let i = 0; i < (cep ? 22 : 44); i++) { const a = -9 + r() * 17, b = -11 + r() * 12; if ((a > -2.6 && b > -6.2) || (a > 5 && b > -3)) continue; dikTas(S, "sasDuz", P(a, b), X.g, [Math.cos(0.2), Math.sin(0.2)], { tip: tip[i % 6], H: 0.6 + r() * 0.65, w: 0.1 + r() * 0.05, c: sec(R.mezar), r, cep }); }
    cimen(S, "sasOt", (a, b) => W(a, b, 0), 520, (z) => { const a = -9 + z() * 16, b = -10 + z() * 11.5; return a > -2.3 && b > -5.7 ? null : [a, b]; }, r, R.ot, [0.07, 0.2]);
  }
  o.yap = () => { [On, Sag, Arka, Sol].forEach(yuz); lahit(); cevre(); };
  // Çevre (30. tur): yalnız fotoğraflarda görülen parçalar
  return cevre30(S, o, (A) => {
    // Mezarlığın iri iğne yapraklıları ve yere dökülen kuru yaprak
    A.ladin(P(-6.6, 2.4), { R: 2.4, H: 9.5, n: 2200, b: 0.24, govde: 2.2 }); A.ladin(P(6.8, -5.4), { R: 2.3, H: 9, n: 2000, b: 0.24, govde: 2.4 }); A.dokuk([0, -3.6], 4.2, 420); A.dokuk([3.4, 0.4], 2.6, 160);
  });
}
