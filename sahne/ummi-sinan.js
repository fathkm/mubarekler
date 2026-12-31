// ÜMMÎ SİNAN TÜRBESİ (Düğmeciler, Eyüpsultan): tevhidhâneye bitişik, yeşil sıvalı, kiremit çatılı alçak türbe; sokağa bakan kemerli niyaz penceresi.
// Dayanak: Ali Osman Dilekoğlu'nun Commons'taki cephe fotoğrafı; bina sınırı OpenStreetMap'ten, ölçüler sınır ile fotoğraftan.
// Tahminler: sokaktan görünmeyen yüzler, tevhidhânenin fotoğraf dışında kalan kısmı. İçinin fotoğrafı bulunamadığı için içi yapılmadı.
// Yerel eksen: a cepheye bakanın sağına (kuzeybatı, tevhidhâne yönü), b sokağa (kuzeydoğu); (0, 0) sokak cephesinin ortası.
import { cevre as cevreEk } from "./bulut-c-cevre.js";
import { yum } from "./bursa-ortak.js";
import { rasgele } from "./dokular.js";
import { cubuk } from "./hudayi.js";
import { duzM, ot } from "./uc-kumbetler-orgu.js";
import { takim } from "./tahir-zuhre-orgu.js";
import { egik, kiremit, mahya } from "./ahmed-gazi-becin-ortak.js";
import { ayikla } from "./fatma-hanim-ortak.js";
import { PI, kar, yayN, aralikAc } from "./cimcime-ortak.js";
import { orgu, silmeCok } from "./surici-orgu.js";
import { umsMalzeme, R } from "./ummi-sinan-doku.js";

const AZ = (46.9 * PI) / 180, A = 4.17, D = 11.7, H = 2.85, HS = 3.5, H2 = 6.3, TB = -1.45; // H gövde, HS saçak üstü, H2 tevhidhâne
const EG = (a) => 0.045 * Math.max(-9, Math.min(9, a)); // sokağın sağa doğru yükselişi
const D4 = (a, b, c, d) => [[a, c], [b, c], [b, d], [a, d]];
export function ummiSinan(S) {
  const kay = S.t?.kay || [0, 0], n = [Math.sin(AZ), Math.cos(AZ)], t = [-n[1], n[0]], C = [3.45 - kay[0], 5.55 - kay[1]], P = (a, b) => [C[0] + t[0] * a + n[0] * b, C[1] + t[1] * a + n[1] * b], ab = (x, y) => { const X = x - C[0], Y = y - C[1]; return [X * t[0] + Y * t[1], X * n[0] + Y * n[1]]; };
  const g = S.ham(...P(0, 2)), W = (a, b, h) => [...P(a, b), g + h], r = rasgele(1568), cep = !!S.cep, Q = (a0, a1, b0, b1) => [P(a0, b0), P(a1, b0), P(a1, b1), P(a0, b1)].reverse(), M0 = P(0.3, -3), ccw = (p) => { let s = 0; p.forEach((q, i) => { const k = p[(i + 1) % p.length]; s += q[0] * k[1] - k[0] * q[1]; }); return s < 0 ? p.slice().reverse() : p; };
  const o = {
    C, g, P, W, T: P, merkez: M0, yari: 5.5, on: n, tepe: 5, vakit: "ogle", hedefKay: [0, 0], engeller: [], insanOto: 0, icKat: g, yama: { m: P(0, 1), y: 13 }, icMalzeme: () => umsMalzeme(S.cep),
    yer: (x, y, h) => { const [a, b] = ab(x, y), d = Math.hypot(Math.max(0, -9 - a, a - 23), Math.max(0, -21 - b, b - 8)), z = g - 0.16 + EG(a); return z + (h - z) * yum(0, 8, d); },
    serbest: (x, y) => { const [a, b] = ab(x, y); if (b < 0.3 && b > -21 && a > -12 && a < 23.5) return false; if (a > 4 && a < 23.5 && b < 0.3 && b > -21) return false; return undefined; },
    dolu: [ccw(Q(-A, A, -D, 0)), ccw(Q(A, 22.7, -12.6, TB)), ccw(Q(12.8, 23.2, -20.7, -12.6))], sil: (b) => { const [a, c] = ab(...b.m); return a > -5 && a < 24 && c > -21 && c < 2; },
    alan: [["tasZ", ccw(Q(-11, 23, 1, 9))], ["cim", ccw(Q(-13, -A, -14, 0))]], agac: [["servi", ...P(-0.4, -13.6), 1.65], ["servi", ...P(1.7, -14.4), 1.75]],
    yayDar: [-3, 0], bakis: { u: n, e: 0.08, d: 14 }, yuru: [...P(-5, 5), ...P(3, 4)]
  };
  o.bakisSec = () => { const dikey = globalThis.innerWidth < globalThis.innerHeight * 0.8, f = AZ + ((dikey ? 4 : 8) * PI) / 180; Object.assign(o.bakis, { u: [Math.sin(f), Math.cos(f)], e: 0.08, d: dikey ? 21 : 14 }); }; o.bakisSec();
  o.ziyaret = () => [
    { yol: [W(-3, 9, 1.75), W(-1.2, 8, 1.7)], bak: W(0.3, 0, 1.9), ad: "Ümmî Sinan Türbesi", yazi: "Halvetîliğin Sinâniyye kolunun pîri İbrâhim Ümmî Sinan’ın türbesidir. Yeşil sıvalı, kiremit çatılı alçak yapı, sağındaki tevhidhâneye bitişiktir." },
    { yol: [W(-0.6, 9.2, 1.7), W(-0.4, 9.4, 1.7)], bak: W(5.4, 0.6, 3.0), ad: "Tevhidhâne", yazi: "Yandaki daha yüksek yapı dergâhın zikir yeridir. Fotoğrafta görünmeyen yüzleri modelde sade bırakıldı." },
    { yol: [W(0.5, 4, 1.65), W(0.1, 2.5, 1.55)], bak: W(0, 0, 1.0), ad: "Niyaz penceresi", yazi: "Sokaktan geçenlerin durup dua ettiği penceredir. Üstünde bir fener ve küçük bir levha vardır; levhanın yazısı fotoğrafta okunmadığı için yerine bezeme çizildi." },
    { yol: [W(0.05, 2.1, 1.5), W(0, 1.7, 1.45)], bak: W(0, -0.5, 0.85), ad: "Huzurda", yazi: "Ümmî Sinan 1568’de vefat etti. İçeride pîrin ve dergâh büyüklerinin sandukaları bulunur; içinin fotoğrafı bulunamadığı için ziyaret pencerede biter. Burada bir Fâtiha okunur." }
  ];
  o.insan = () => [];
  const T = takim(S, "um", { r, L: R.tas, dz: R.harc }), { Y, sec, pano, yanlar, kutu } = T, F = duzM(C, AZ, 0, g), KR = (z) => kar(sec(R.kiremit, z), 0.8 + z() * 0.32), sv = (k = 1) => kar(R.siva, k), cS = kar(R.siva, 0.92);
  function turbe() {
    const w = 0.565, y0 = 0.05, ky = 1.42, kH = 0.21, ac = [[-w, y0], [w, y0], ...yayN(w, kH, ky, 0, 26).reverse()];
    pano("umSiva", F, D4(-A, A, -0.5, HS), 0, sv(), undefined, [ac]); yanlar("umSiva", F, [...ac, ac[0]], 0, -0.2, sv(0.8));
    for (const [az, u, d] of [[AZ - PI / 2, D / 2, A], [AZ + PI, A, D], [AZ + PI / 2, D / 2, A]]) pano("umSiva", duzM(P(0, az === AZ + PI ? 0 : -D / 2), az, d, g), D4(-u, u, -0.5, HS), 0, sv());
    // Köşe pilastrları ve üst kuşak: sıvada ince çıkıntı
    for (const [a, b] of [[-A, -A + 0.46], [A - 0.78, A - 0.02]]) { pano("umSiva", F, D4(a, b, -0.1, H), 0.022, R.sivaA); yanlar("umSiva", F, [[b, -0.1], [b, H], [a, H], [a, -0.1], [b, -0.1]], 0.022, 0, sv(0.72)); }
    pano("umSiva", F, D4(-A, A, H, HS), 0.024, R.sivaA); kutu("umSiva", F, 0, H - 0.012, 2 * A, 0.016, 0, 0.026, sv(0.7));
    // Pencerenin iki kademeli kemerli çerçevesi
    for (const [x0, x1, y, h, d, c] of [[0.86, 1.1, 1.46, 0.72, 0.045, R.sivaA], [0.6, 0.82, 1.46, 0.46, 0.06, sv(1.04)]]) { const ic = [[-x0, -0.02], ...yayN(x0, h - (x1 - x0), y, 0, 30), [x0, -0.02]], dis = [[-x1, -0.02], ...yayN(x1, h, y, 0, 30), [x1, -0.02]]; pano("umSiva", F, [...dis, ...ic.slice().reverse()], d, c); yanlar("umSiva", F, dis.slice().reverse(), d, 0, sv(0.74)); yanlar("umSiva", F, ic, d, 0, sv(0.78)); for (const e of [-1, 1]) { kutu("umSiva", F, (e * (x0 + x1)) / 2, y - 0.05, x1 - x0 + 0.07, 0.035, 0, d + 0.03, R.sivaA); kutu("umSiva", F, (e * (x0 + x1)) / 2, y - 0.015, x1 - x0 + 0.1, 0.03, 0, d + 0.045, R.sivaA); } }
    kutu("umTas", F, 0, -0.08, 1.5, 0.12, -0.2, 0.16, kar(R.kufeki[0], 0.95));
    // Koyu konsol, fener, altın levha
    { const k = [[-0.065, 1.63], [0.065, 1.63], [0.12, 2.14], [-0.12, 2.14]]; pano("umBoya", F, k, 0.1, R.demir); yanlar("umBoya", F, [...k, k[0]], 0.1, 0, R.demir); const q = D4(-0.4, 0.4, 2.15, 2.44); pano("umLevha", F, q, 0.07, [1, 1, 1], (u, h) => [(u + 0.4) / 0.8, (h - 2.15) / 0.29]); yanlar("umBoya", F, [...q, q[0]], 0.07, 0, kar(R.altin, 0.6));
      const p = F(0, 0, 0.2), z = g + 2.52, c = R.fener; cubuk(S, "umBoya", F(0, 2.5, 0), F(0, 2.5, 0.2), 0.014, c, 6); cubuk(S, "umBoya", F(0, 2.46, 0.02), F(0, 2.56, 0.16), 0.01, c, 6); S.torna("umBoya", p, [[0.012, z - 0.03], [0.03, z], [0.06, z + 0.03], [0.06, z + 0.045]], 6, c); S.torna("umCam2", p, [[0.055, z + 0.045], [0.1, z + 0.25]], 6, [1, 1, 1]); for (let i = 0; i < 6; i++) { const f = (i / 6) * 2 * PI, a = (e, h) => [p[0] + Math.cos(f) * e, p[1] + Math.sin(f) * e, h]; cubuk(S, "umBoya", a(0.058, z + 0.045), a(0.103, z + 0.25), 0.007, c, 4); } S.torna("umBoya", p, [[0.125, z + 0.25], [0.12, z + 0.27], [0.06, z + 0.34], [0.045, z + 0.4], [0.02, z + 0.45], [0.024, z + 0.49], [0.006, z + 0.53], [0.002, z + 0.62]], 6, c); }
    // Demir parmaklık: üstte ışınsal, altta kıvrımlı; arkada perde ve koyu iç
    { const d = -0.05, cd = R.demir, L = (a, b, q = 0.009) => cubuk(S, "umBoya", F(...a, d), F(...b, d), q, cd, 5); L([-w, y0 + 0.02], [w, y0 + 0.02], 0.014); for (const h of [0.38, 0.72, 1.07, ky]) L([-w, h], [w, h], 0.011); for (let i = 0; i <= 8; i++) { const u = -w + 0.01 + (i / 8) * (2 * w - 0.02); L([u, y0], [u, ky], i % 4 ? 0.008 : 0.013); } for (let i = 0; i <= 8; i++) { const a = PI * (i / 8); L([0.13 * Math.cos(a), ky + 0.07 * Math.sin(a)], [0.985 * w * Math.cos(a), ky + 0.985 * kH * Math.sin(a)], 0.008); if (i) { const b = PI * ((i - 1) / 8); L([0.13 * Math.cos(a), ky + 0.07 * Math.sin(a)], [0.13 * Math.cos(b), ky + 0.07 * Math.sin(b)], 0.008); } } const yy = yayN(w - 0.01, kH - 0.005, ky, 0, 20); for (let i = 1; i < yy.length; i++) L(yy[i - 1], yy[i], 0.013);
      if (!cep) for (const [h0, h1] of [[0.07, 0.38], [0.38, 0.72], [0.72, 1.07], [1.07, ky]]) for (let i = 0; i < 8; i++) { const u = -w + ((i + 0.5) / 8) * 2 * w, s = i % 2 ? 1 : -1, m = (h0 + h1) / 2, q = (h1 - h0) * 0.42; let e = null; for (let k = 0; k <= 12; k++) { const v = -1 + k / 6, x = u + s * 0.045 * Math.sin(v * PI), z = m + v * q; if (e) cubuk(S, "umBoya", F(...e, d), F(x, z, d), 0.0055, cd, 4); e = [x, z]; } } }
    pano("umKara", F, D4(-w - 0.1, w + 0.1, 0, 1.75), -0.42); for (const s of [-1, 1]) { const m = 12, L = [1.6, 1.2, 0.8, 0.45, 0.05], E = [0.4, 0.37, 0.33, 0.29, 0.26]; for (let j = 1; j < L.length; j++) for (let i = 0; i < m; i++) { const at = (k, q) => F(s * (w + 0.06 - (E[q] * k) / m), L[q], -0.3 + 0.02 * Math.sin(k * 2.2)); Y("Tul").dort(at(i, j), at(i + 1, j), at(i + 1, j - 1), at(i, j - 1), [0, 0, 0.1, 0, 0.1, 0.1, 0, 0.1], kar(R.perde, 0.3 + 0.14 * Math.sin(i * 2.2))); } }
    // İçbükey saçak, oluk, kiremit
    const kok = ccw([P(-A, -D), P(A, -D), P(A, 0), P(-A, 0)]), ck = Array.from({ length: 9 }, (_, i) => { const f = (i / 8) * (PI / 2); return [0.03 + 0.62 * (1 - Math.cos(f)), 0.1 + 0.5 * Math.sin(f), 0.98 - 0.1 * (i / 8)]; }); silmeCok(Y("Siva"), kok, g + H, [[0.02, 0.06, 0.9], ...ck, [0.68, 0.62, 0.9], [0.68, 0.68, 0.95]], R.sivaA, R.sivaA);
    const e = 0.86, z = g + HS + 0.06, k0 = [[-A - e, e], [A + 0.05, e], [A + 0.05, -D - e], [-A - e, -D - e]], tp = 1.15, T0 = [-0.4, -D / 2], T1 = T0, V = (q, h = 0) => [...P(...q), z + h];
    // Üç eğim: ön, sol ve arka (sağ yanı tevhidhâne duvarına dayanır)
    const egim = (p, q, m0, m1) => { const m = [(m0[0] + m1[0]) / 2, (m0[1] + m1[1]) / 2], E = egik(V(p), V(q), V(m, tp)), lt = Math.hypot(m0[0] - m1[0], m0[1] - m1[1]) / 2; kiremit(Y("Kiremit"), E, E.L, (h) => E.l / 2 + (lt - E.l / 2) * Math.min(1, h / E.L), r, KR, { en: 0.24, boy: 0.42, k: cep ? 3 : 4 }); }; const R0 = [A + 0.05, T0[1]], R1 = [A + 0.05, T1[1]];
    const uc = (p, q, tt, bb) => { Y("Kiremit").dort(V(p, -0.03), V(q, -0.03), V(tt, tp - 0.03), V(bb, tp - 0.03), [0, 0, 1, 0, 1, 1, 0, 1], kar(R.kiremit[3], 0.8)); }; const KN = [[k0[0], k0[1], R0, T0], [k0[2], k0[3], T1, R1], [k0[3], k0[0], T0, T1]]; KN.forEach(([p, q, a, b]) => { uc(p, q, a, b); egim(p, q, a, b); }); for (const [a, b] of [[k0[0], T0], [k0[3], T1], [T0, R0]]) mahya(S, "umKiremit", V(a, a === T0 ? tp : 0.04), V(b, tp), r, KR, 0.08);
    { const at = (a, b) => W(a, b, HS + 0.02), c = R.oluk; for (const [p, q] of [[[-A - 0.93, 0.95], [A + 0.08, 0.95]], [[-A - 0.93, 0.95], [-A - 0.93, -D - 0.9]]]) { cubuk(S, "umBoya", at(...p), at(...q), 0.075, c, 10); const l = Math.hypot(q[0] - p[0], q[1] - p[1]), m = Math.round(l / 0.62); for (let i = 0; i <= m; i++) { const f = i / m, x = [p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f], y = at(...x); S.torna("umBoya", y, [[0.03, y[2] - 0.085], [0.088, y[2] - 0.03], [0.088, y[2] + 0.05], [0.03, y[2] + 0.085]], 6, kar(c, 0.8)); } } }
    // Yeşil iniş boruları
    for (const [u, q] of [[A - 0.18, 0.05], [A - 0.03, 0.035]]) { const c = sv(0.95), Z = [[u - 0.3, 3.48, 0.72], [u - 0.28, 3.15, 0.5], [u, 2.55, 0.1], [u, 0, 0.1]]; for (let i = 1; i < 4; i++) cubuk(S, "umBoya", F(...Z[i - 1]), F(...Z[i]), q, c, 8); for (const h of [0.6, 1.5, 2.4]) kutu("umBoya", F, u, h, 2 * q + 0.03, 0.03, 0, 0.1 + q + 0.01, sv(0.8)); }
  }
  function tevhidhane() {
    const duv = (p, h, c = sv()) => { p = ccw(p); for (let i = 0; i < p.length; i++) { const a = p[i], b = p[(i + 1) % p.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]) / 4; Y("Siva").dort([...a, g - 0.6], [...b, g - 0.6], [...b, g + h], [...a, g + h], [0, 0, l, 0, l, h / 4, 0, h / 4], c); } return p; }; duv(Q(A + 0.12, 22.7, -12.6, TB), H2); duv(Q(12.8, 23.2, -20.7, -12.6), 4.2);
    const cati = (a0, a1, b0, b1, h, tp) => { const e = 0.45, k = [[a0 - e, b1 + e], [a1 + e, b1 + e], [a1 + e, b0 - e], [a0 - e, b0 - e]], w = (b1 - b0) / 2 + e, T0 = [a0 - e + w * 0.9, (b0 + b1) / 2], T1 = [a1 + e - w * 0.9, (b0 + b1) / 2], V = (q, z = 0) => W(...q, h + z); silmeCok(Y("Siva"), ccw(Q(a0, a1, b0, b1)), g + h - 0.35, [[0, 0, 0.9], [0.05, 0.02], [0.05, 0.1], [0.32, 0.3, 0.85], [0.44, 0.36]], R.sivaA, kar(R.dami, 0.7)); for (const [p, q, a, b] of [[k[0], k[1], T1, T0], [k[1], k[2], T1, T1], [k[2], k[3], T0, T1], [k[3], k[0], T0, T0]]) { Y("Kiremit").dort(V(p), V(q), V(a, tp - 0.03), V(b, tp - 0.03), [0, 0, 1, 0, 1, 1, 0, 1], kar(R.kiremit[3], 0.8)); const E = egik(V(p, 0.03), V(q, 0.03), V([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], tp)), lt = Math.hypot(a[0] - b[0], a[1] - b[1]) / 2; kiremit(Y("Kiremit"), E, E.L, (z) => E.l / 2 + (lt - E.l / 2) * Math.min(1, z / E.L), r, KR, { en: 0.3, boy: 0.6, k: 3 }); } for (const [a, b] of [[k[0], T0], [k[3], T0], [k[1], T1], [k[2], T1], [T0, T1]]) mahya(S, "umKiremit", V(a, a === T0 ? tp : 0.05), V(b, tp), r, KR, 0.09); };
    cati(A + 0.12, 22.7, -12.6, TB, H2, 2.6); cati(12.8, 23.2, -20.7, -12.6, 4.2, 1.6);
    const pen = (M, x, w, y0, y1) => { const q = D4(x - w, x + w, y0, y1); pano("umCam", M, q, 0.004); for (const [e, u, h, a, b] of [[0, x, y1, 2 * w + 0.1, 0.05], [0, x, y0 - 0.07, 2 * w + 0.24, 0.07]]) kutu("umSiva", M, u, h, a, b, 0, 0.06 + e, R.sivaA); for (const u of [x - w - 0.025, x + w + 0.025, x]) kutu("umDuz", M, u, y0, u === x ? 0.04 : 0.05, y1 - y0, 0, 0.03, u === x ? sv(0.9) : R.sivaA); for (const s of [-1, 1]) pano("umTul", M, D4(x + s * w * 0.5 - w * 0.42, x + s * w * 0.5 + w * 0.42, y0 + 0.04, y1 - 0.04), 0.008, kar(R.perde, 0.8)); };
    const L = duzM(P(A + 0.12, 0), AZ + PI / 2, 0, g), O = duzM(P(0, TB), AZ, 0, g); pen(L, -3.95, 0.62, 4.78, 5.85); for (const x of [9.2, 12.4, 15.6, 18.8]) pen(O, x, 0.45, 3.6, 4.9); // cephenin devamı fotoğrafta yok: sade pencereler
    pano("umBoya", O, D4(A + 0.75, A + 0.95, 2.95, 3.2), 0.09, sv(0.75)); yanlar("umBoya", O, [...D4(A + 0.75, A + 0.95, 2.95, 3.2), [A + 0.75, 2.95]], 0.09, 0, sv(0.6)); cubuk(S, "umBoya", O(A + 0.2, 2.75, 0.02), O(9, 2.7, 0.02), 0.012, sv(0.6), 4);
  }
  function cevre() {
    // Solda moloz bahçe duvarı ve demir parmaklık
    const u0 = -12, h = 1.5, f = { K: R.tas, harc: R.harc, boy: cep ? [0.16, 0.26] : [0.09, 0.2], en: cep ? [0.2, 0.5] : [0.12, 0.42], g: 0.006, kose: 0.03, oyn: 0.012, kal: [0, 0.03], dip: -0.02, ara: 0.26, ince: !cep, r }; orgu(Y("Tas"), Y("Harc"), duzM(C, AZ, -0.05, g), { u0, u1: -A, h0: -0.6, h1: h, ...f, ton: (u, z) => 0.8 + 0.2 * Math.min(1, z / 0.6) }); orgu(Y("Tas"), Y("Harc"), duzM(C, AZ + PI, 0.5, g), { u0: A, u1: 12, h0: -0.6, h1: h, ...f, ince: false, boy: [0.16, 0.26], en: [0.2, 0.5] }); kutu("umBeton", F, (u0 - A) / 2, h, -A - u0, 0.09, -0.53, 0.02, R.kufeki[1]);
    for (const z of [h + 0.18, h + 1.0]) cubuk(S, "umBoya", F(u0, z, -0.25), F(-A - 0.02, z, -0.25), 0.014, R.demir, 5); for (let u = u0; u < -A; u += cep ? 0.24 : 0.12) { cubuk(S, "umBoya", F(u, h + 0.05, -0.25), F(u, h + 1.12, -0.25), 0.008, R.demir, 4); if (!cep) S.torna("umBoya", F(u, 0, -0.25), [[0.004, g + h + 1.1], [0.016, g + h + 1.13], [0.001, g + h + 1.2]], 4, R.demir); }
    // Kaldırım, bordür, kilit parke yol
    const du = (a0, a1, b0, b1, z, c) => { const m = Math.ceil((a1 - a0) / 3); for (let i = 0; i < m; i++) { const p = a0 + ((a1 - a0) * i) / m, q = a0 + ((a1 - a0) * (i + 1)) / m; Y("Parke").dort(W(q, b1, z + EG(q)), W(p, b1, z + EG(p)), W(p, b0, z + EG(p)), W(q, b0, z + EG(q)), [q / 2, b1 / 2, p / 2, b1 / 2, p / 2, b0 / 2, q / 2, b0 / 2], c); } }; du(-12, 4.29, 0, 1.0, 0, kar(R.parkeA, 0.92)); du(4.29, 23, TB, 1.0, 0, kar(R.parkeA, 0.92)); du(-12, 0.4, 1.0, 7.6, -0.13, R.parkeA); du(0.4, 23, 1.0, 7.6, -0.13, R.parkeB);
    for (let a = -12; a < 23; a += 0.72) { const b = 1.08; S.kutu("umBeton", P(a + 0.36, b), t, g - 0.3 + EG(a + 0.36), 0.71, 0.16, 0.31 + r() * 0.01, kar(R.bordur, 0.9 + r() * 0.2), 0.75); }
    for (const a of [-1.55, 0.89]) { const p = P(a, a < 0 ? 4.5 : 4.05), z = g - 0.13 + EG(a); S.torna("umBoya", p, [[0.05, z], [0.05, z + 0.68], [0.002, z + 0.685]], 14, R.pas); for (const h1 of [0.44, 0.57]) S.torna("umBoya", p, [[0.052, z + h1], [0.052, z + h1 + 0.07]], 14, R.sari); }
    for (let i = 0; i < (cep ? 50 : 260); i++) { const k = r(), a = k < 0.5 ? -12 + r() * 8 : -8 + r() * 14, b = k < 0.5 ? 0.02 + r() * 0.2 : 1.17 + r() ** 2 * 0.3; ot(Y("Ot"), W(a, b, (k < 0.5 ? 0 : -0.13) + EG(a)), 0.06 + r() ** 2 * 0.26, r, R.ot, 5); }
  }
  o.yap = () => { const bos = (x, y) => { const [a, b] = ab(x, y); return a > -8.5 && a < 24 && b > -13 && b < 17; }; aralikAc(S, o, bos); ayikla(S, o, (x, y) => !bos(x, y)); turbe(); tevhidhane(); cevre(); cevreEk(S, { P, ab, g }, { agac: [["mese", -10.4, -4.2, 1.15], ["mese", -13.4, -7.5, 1.3], ["mese", -8.2, -13.5, 1.35]] }); };
  return o;
}
