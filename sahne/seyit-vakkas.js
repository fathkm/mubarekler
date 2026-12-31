// SEYİT VAKKAS TÜRBESİ (Giresun): pembemsi kesme taştan sekizgen gövde, saçak altında koyu taş kuşak, bütün gövdeyi örten dikişli kurşun kubbe; önünde moloz taş duvar ve demir parmaklık.
// Dayanak: Girtab2828'in Commons'taki 2015 tarihli tek fotoğrafı (CC BY-SA 4.0). Ölçüler kapı boyundan.
// Tahminler: kayıt noktası kesin değildir; kapının kuzeydeki sokağa baktığı, bahçenin sokaktan yüksek oluşundan ve sokağın sağa doğru inişinden çıkarıldı. Fotoğrafta görünmeyen beş yüz penceresiz, sade bırakıldı.
// Fotoğrafta kapı açık, içi karanlıktır; içinin fotoğrafı olmadığından kapı kapalı çizildi. Türbenin önünü kapatan budanmış ağaç ile trafik levhası konmadı.
// Yerel eksen: a cepheye bakanın sağına (batıya), b içeri (güneye); (0, 0) türbenin ortası.
import { ciplak, komsu } from "./bulut-c-cevre.js";
import { yum } from "./bursa-ortak.js";
import { rasgele } from "./dokular.js";
import { cubuk } from "./hudayi.js";
import { tasDuvar, ag, ot } from "./uc-kumbetler-orgu.js";
import { takim, sirala } from "./tahir-zuhre-orgu.js";
import { PI, kar, yayN, yayF, kemerTas, profil, aralikAc } from "./cimcime-ortak.js";
import { svMalzeme, R } from "./seyit-vakkas-doku.js";
import { yasli } from "./bulut-c-yas.js";

// Tane, liken ve yağmur izi: fotoğraftaki yıpranmaya göre, ek doku belleği istemeden
const YAS = { svTas: { tane: 0.35, liken: 0.2, iz: 0.3, lk: [0.33, 0.32, 0.28] }, svDuz: { tane: 0.3, liken: 0.2, iz: 0.3, lk: [0.33, 0.32, 0.28] }, svKursun: { tane: 0.25, liken: 0.1, iz: 0.3, ton: [1.42, 1.62, 1.55], lk: [0.33, 0.32, 0.28] } };

const TH = PI - 0.027, e0 = [Math.cos(TH), -Math.sin(TH)], n0 = [Math.sin(TH), Math.cos(TH)], A = 4.7, T8 = A * Math.tan(PI / 8), D4 = (a, b, c, d) => [[a, c], [b, c], [b, d], [a, d]];
const HB = 3.6, HS = 4.06, HC = 4.52, BD = -6.65; // koyu kuşak, saçak silmesi, kurşun kenar; ön bahçe duvarı

export function seyitVakkas(S) {
  const kay = S.t?.kay || [0, 0], C = [-kay[0], -kay[1]], P = (a, b) => [C[0] + e0[0] * a + n0[0] * b, C[1] + e0[1] * a + n0[1] * b], ab = (x, y) => { const p = x - C[0], q = y - C[1]; return [p * e0[0] + q * e0[1], p * n0[0] + q * n0[1]]; };
  const sk = (a) => S.ham(...P(a, -8.6)), g = sk(0) + 0.95, W = (a, b, h) => [...P(a, b), g + h], r = rasgele(1461), cep = !!S.cep, Dk = (a, b, c, d) => [P(a, c), P(b, c), P(b, d), P(a, d)];
  const oct = (a, b) => { let m = -9; for (let k = 0; k < 8; k++) { const t = (k * PI) / 4; m = Math.max(m, a * Math.sin(t) + b * Math.cos(t)); } return m; };
  const o = {
    C, g, P, W, T: P, merkez: C, yari: 10, on: [-n0[0], -n0[1]], tepe: 10.3, vakit: "ogle", hedefKay: [0, 0], engeller: [], insanOto: 0, icMerkez: C, icMalzeme: () => yasli(svMalzeme(S.cep), YAS), yama: { m: P(0, -2), y: 15 },
    yer: (x, y, h) => { const [a, b] = ab(x, y); if (b < BD + 0.9) { const s = sk(a), d = Math.max(0, -12 - b, Math.abs(a) - 14); return s - 0.02 + (h - s + 0.02) * yum(0, 8, d); } const d = Math.hypot(Math.max(0, Math.abs(a) - 7.6), Math.max(0, b - 7)); return g - 0.03 + (h - g + 0.03) * yum(0, 11, d); },
    serbest: (x, y) => { const [a, b] = ab(x, y); if (oct(a, b) < A + 0.4) return false; if (b > BD - 0.35 && b < BD + 0.35 && Math.abs(a) < 8.4) return false; return undefined; },
    dolu: [Array.from({ length: 8 }, (_, k) => { const t = (k + 0.5) * (PI / 4), q = A / Math.cos(PI / 8); return P(Math.sin(t) * q, Math.cos(t) * q); })], sil: (b) => { const [a, q] = ab(...b.m); return (Math.abs(a) < 10 && q > -7 && q < 8) || (Math.abs(a) < 22 && q > -6 && q < 11); },
    alan: [["tasZ", Dk(-8.2, 8.2, BD, 7.5)], ["kaldirimZ", Dk(-15, 15, BD - 1.5, BD)]],
    agac: [["cinar", ...P(-9.5, 7), 0.8], ["cinar", ...P(9.5, 6), 0.75], ["servi", ...P(7.4, 6.6), 0.8]],
    bakis: { u: [-n0[0], -n0[1]], e: 0.1, d: 20 }, yuru: [...P(1, -8), ...P(0.4, -5.6)]
  };
  o.bakisSec = () => { const dik = globalThis.innerWidth < globalThis.innerHeight * 0.8, s = dik ? 0.78 : 0.12; Object.assign(o.bakis, { u: [e0[0] * s - n0[0], e0[1] * s - n0[1]], e: dik ? 0.13 : 0.11, d: dik ? 27 : 18 }); }; o.bakisSec();
  o.ziyaret = () => [
    { yol: [W(4.2, -13.2, 1.3), W(2.4, -11.6, 1.2)], bak: W(0, 0, 3.9), ad: "Seyit Vakkas Türbesi", yazi: "Türbe Giresun'un merkezindedir. Sekiz kenarlı gövdesi pembemsi kesme taştan örülmüştür. Duvarın üstünde koyu taştan bir kuşak dolaşır; kurşun kaplı kubbe bütün gövdeyi örter." },
    { yol: [W(3.6, -6.0, 1.62), W(2.5, -6.15, 1.62)], bak: W(0, -A, 1.85), ad: "Kapı", yazi: "Kapının iki yanında yivli birer taş ayak, üstünde basık bir kemer vardır. Üstteki levhada “Seyit Vakkas Hazretleri” adı ile 1461 yılı yazar." },
    { yol: [W(3.6, -6.0, 1.65), W(5.4, -5.6, 1.6)], bak: W(3.35, -3.35, 1.6), ad: "Sivri kemerli pencere", yazi: "Yan yüzlerdeki pencereler sivri kemerlidir. Her biri duvara hafifçe gömülü bir çerçevenin içinde durur ve işlemeli demir parmaklıkla korunur." },
    { yol: [W(-3.4, -6.0, 1.62), W(-2.6, -6.15, 1.62)], bak: W(-0.1, -A, 1.9), ad: "Huzurda", yazi: "Seyit Vakkas'ın hayatı hakkında güvenilir bilgi bulunamadı. Ziyaret dışarıda biter, çünkü türbenin içinin serbest bir fotoğrafı yoktur. Burada sessizce Fâtiha okunur." }
  ];
  o.insan = () => [[...P(-5.6, -5.4), g, P(0, 0), "dua", "ceketli"]];
  aralikAc(S, o, (x, y) => { const [a, b] = ab(x, y); return Math.abs(a) < 13 && b > -26 && b < 9; });
  const T = takim(S, "sv", { r, L: R.tas, dz: R.derz }), { Y, sec, pano, yanlar, kutu, moloz } = T;
  const yz = (k) => { const t = PI + (k * PI) / 4, n = [Math.sin(t), Math.cos(t)]; return (u, h, z = 0) => W(n[0] * (A + z) - n[1] * u, n[1] * (A + z) + n[0] * u, h); }; // k = 0 ön yüz; u bakana göre sağa
  let KG = 1; // güneş almayan kuzey yüzlerini fotoğraftaki aydınlığa getirir
  const nem = (u, h) => (1 - 0.16 * Math.exp(-Math.max(0, h) / 0.4)) * (0.97 + 0.05 * Math.sin(u * 2.3 + h * 1.1) * Math.sin(h * 1.9 - u)), KS = [1.18, 1, 0.8], tk = (k = 1, z = r) => (z() < 0.1 ? sec(R.pembe, z) : sec(R.tas, z)).map((v, i) => v * KS[i] * KG * k * (0.97 + z() * 0.07)), sl = (k = 1) => R.silme.map((v, i) => v * KS[i] * KG * k);
  const org = (M, H, U, delik = [], k = 1, d = 0) => tasDuvar(Y("Tas"), (u, h, z = 0) => M(u, h, z + d), H, U, { r, en: cep ? [0.5, 0.9] : [0.3, 0.72], g: 0.0022, gu: 0.0022, dd: 0.006, delik, derz: R.derz, kal: () => (r() - 0.5) * 0.005, renk: (_, z, u, h) => tk(k * nem(u, h), z) });
  const serit = (M, h0, z0, h1, z1, c, ek = 0) => { const a = (A + z0) * Math.tan(PI / 8) + ek, b = (A + z1) * Math.tan(PI / 8) + ek, n = 5; for (let i = 0; i < n; i++) { const s = -1 + (2 * i) / n, t = -1 + (2 * (i + 1)) / n, k = typeof c === "function" ? c() : c; Y("Tas").dort(M(a * s, h0, z0), M(a * t, h0, z0), M(b * t, h1, z1), M(b * s, h1, z1), [(a * s) / 4, h0 / 4, (a * t) / 4, h0 / 4, (b * t) / 4, (h1 + z1) / 4, (b * s) / 4, (h1 + z1) / 4], k); } };

  function govde() {
    const SR = sirala(-0.6, HB, cep ? 0.42 : 0.33);
    for (let k = 0; k < 8; k++) { KG = [1.55, 1.42, 1.12, 1, 1, 1, 1.12, 1.42][k]; const M = yz(k), on = k === 0, pn = k === 1 || k === 7, w = 0.43, ky = 1.55, kh = 0.92, PW = 1.42, PH = 2.92;
      const D = on ? [{ u0: -0.79, u1: 0.79, alt: -0.1, ust: yayF(0.79, 0.5, 2.1, 0.12) }] : [{ u0: -PW, u1: PW, alt: 0.05, ust: () => PH }];
      org(M, SR, () => [-T8, T8], D); tasDuvar(Y("Tas"), M, [HB, HS], () => [-T8, T8], { r, en: [0.4, 0.85], g: 0.003, gu: 0.003, dd: 0.006, derz: kar(R.derz, 0.9), renk: (_, z) => kar(sec(R.koyu, z), KG * (0.92 + z() * 0.16)) });
      // Dışa doğru kademelenen saçak silmesi
      const S1 = [[HS, 0], [HS + 0.02, 0.05], [HS + 0.1, 0.06], [HS + 0.12, 0.03], [HS + 0.2, 0.09], [HS + 0.29, 0.2], [HS + 0.31, 0.25], [HS + 0.42, 0.28], [HC, 0.33]], TN = [0.7, 1, 0.75, 0.95, 0.9, 0.8, 1, 1]; for (let j = 1; j < S1.length; j++) serit(M, S1[j - 1][0], S1[j - 1][1], S1[j][0], S1[j][1], () => kar(tk(), TN[j - 1]));
      if (!on) { const z = -0.07, N = (u, h, q = 0) => M(u, h, q + z), pf = [{ u0: -w, u1: w, alt: 0.5, ust: yayF(w, kh, ky, 0.55) }]; org(N, sirala(0.05, PH, cep ? 0.42 : 0.32), () => [-PW, PW], pn ? pf : []); yanlar("svDuz", M, [...D4(-PW, PW, 0.05, PH), [-PW, 0.05]], 0, z, sl(0.72)); if (pn) pencere(N, w, ky, kh); } else kapi(M);
    } KG = 1;
    // Kurşun kenar, sekizgenden daireye dönen etek ve kubbe
    { const RD = 4.42, y0 = HC + 0.27, HD = 4.15, N = cep ? 48 : 96, q8 = (t, a) => { const v = (((t + PI / 8) % (PI / 4)) + PI / 4) % (PI / 4) - PI / 8; return a / Math.cos(v); };
      const nk = (i, q, h) => { const t = (i / N) * 2 * PI; return W(Math.cos(t) * q(t), Math.sin(t) * q(t), h); }, K = [[(t) => q8(t, A + 0.3), HC], [(t) => q8(t, A + 0.44), HC + 0.02], [(t) => q8(t, A + 0.45), HC + 0.12], [(t) => q8(t, A + 0.36), HC + 0.15]]; for (let j = 1; j < K.length; j++) for (let i = 0; i < N; i++) Y("Kursun").dort(nk(i + 1, ...K[j - 1]), nk(i, ...K[j - 1]), nk(i, ...K[j]), nk(i + 1, ...K[j]), [i * 0.08, 0, i * 0.08 + 0.08, 0, i * 0.08 + 0.08, 0.03, i * 0.08, 0.03], R.kenar);
      const m = 16, F = (i, j) => { if (j === 0) return nk(i, (t) => q8(t, A + 0.36), HC + 0.15); if (j === 1) return nk(i, (t) => q8(t, A + 0.1) * 0.5 + (RD + 0.16) * 0.5, y0 + 0.06); const f = ((j - 2) / (m - 2)) * (PI / 2); return nk(i, () => Math.max(0.01, RD * Math.cos(f)), y0 + 0.3 + (HD - 0.3) * Math.sin(f)); };
      ag(Y("Kursun"), (i, j) => F(N - i, j), N, m, (i, j) => kar(R.kursun, 0.94 + 0.07 * Math.sin(i * 0.7) * Math.sin(j * 0.9)), (i, j) => [(i / N) * 7, j * 0.12]);
      const nr = 32; for (let i = 0; i < nr; i++) { let on = null; const son = i % 2 ? m - 5 : m - 1; for (let j = 0; j <= son; j++) { const q = F((i / nr) * N, j), p = [q[0], q[1], q[2] + 0.012]; if (on) cubuk(S, "svKursun", on, p, 0.028, R.dikis, 5); on = p; } }
      for (const f of [0.36, 0.98]) for (let i = 0; i < nr; i++) { const h = y0 + 0.3 + (HD - 0.3) * Math.sin(f + (i % 2) * 0.05), q = RD * Math.cos(f + (i % 2) * 0.05) + 0.008, p = (s) => { const t = ((i + s) / nr) * 2 * PI; return W(Math.cos(t) * q, Math.sin(t) * q, h); }; for (let s = 0; s < 3; s++) cubuk(S, "svKursun", p(s / 3), p((s + 1) / 3), 0.012, R.dikis, 4); }
      const z = g + y0 + HD, al = kar(R.bakir, 0.7); S.torna("svDemir", C, [[0.2, z - 0.03], [0.1, z + 0.08], [0.06, z + 0.2], [0.05, z + 0.4], [0.1, z + 0.46], [0.13, z + 0.55], [0.1, z + 0.64], [0.04, z + 0.7], [0.07, z + 0.77], [0.02, z + 0.84], [0.018, z + 0.95]], 16, al); for (let i = 0; i < 16; i++) { const t = (k) => { const v = -PI * 0.28 - (k / 16) * PI * 1.44, q = 0.16; return W(q * Math.cos(v), 0, y0 + HD + 1.1 + q * Math.sin(v)); }; cubuk(S, "svDemir", t(i), t(i + 1), 0.013, al, 6); }
      // Saçaktaki küçük ışıldaklar
      for (let k = 0; k < 8; k++) for (const u of [-1.1, 0.4]) { const M = yz(k); kutu("svDemir", M, u, HC + 0.24, 0.16, 0.11, 0.2, 0.29, R.demir); kutu("svDemir", M, u, HC + 0.12, 0.03, 0.13, 0.22, 0.25, R.demir); } }
  }
  function pencere(N, w, ky, kh) {
    const ic = yayN(w, kh, ky, 0.55, 28), dis = yayN(w + 0.2, kh + 0.24, ky, 0.55, 28), z = -0.24; kemerTas(Y("Tas"), N, ic, dis, cep ? 9 : 11, 0.008, () => tk(1.02), { derz: kar(R.derz, KG), bos: 0.002 }); // pencereyi saran sivri kemer basamağı, yanlarda yere iner
    const kd = yayN(1.0, 1.36, 1.5, 0.5, 32); profil(Y("Duz"), N, [[-1.0, 0.05], ...kd, [1.0, 0.05]], [[0, 0, 0.72], [0, 0.034, 1.02], [0.03, 0.036, 1], [0.05, 0.0, 0.85]], sl());
    const p = [[-w, 0.5], ...ic, [w, 0.5]]; yanlar("svDuz", N, [...p, p[0]], 0.012, z, sl(0.76)); pano("svCam", N, p, z); kutu("svDuz", N, 0, 0.42, 2 * w + 0.3, 0.09, -0.02, 0.05, sl());
    const f = yayF(w, kh, ky, 0.55); for (const u of [-w + 0.035, 0, w - 0.035]) kutu("svAhsap", N, u, 0.5, 0.07, f(u) - 0.5 - (u ? 0.02 : 0.05), z, z + 0.05, R.koyuAhsap); for (const h of [0.5, 1.02, 1.5]) kutu("svAhsap", N, 0, h, 2 * w, 0.06, z, z + 0.05, R.koyuAhsap);
    // İşlemeli demir parmaklık: çubuk, kuşak ve kıvrımlar
    const d = -0.08, c = R.demir, cb = (a, b, q = 0.008) => cubuk(S, "svDemir", N(...a, d), N(...b, d), q, c, 5); for (let i = 0; i <= 6; i++) { const u = -0.36 + i * 0.12; cb([u, 0.53], [u, f(u) - 0.06], 0.009); } for (const h of [0.6, 0.95, 1.3, 1.65, 1.95]) { let q = w; while (q > 0.05 && f(q) < h + 0.03) q -= 0.01; cb([-q, h], [q, h], 0.01); if (!cep) for (let i = 0; i < 6; i++) { const u = -0.3 + i * 0.12; if (Math.abs(u) > q) continue; for (const s of [-1, 1]) { let on = null; for (let k = 0; k <= 8; k++) { const t = k * 0.62, e = 0.045 * (1 - k / 11), pt = [u + s * e * Math.cos(t), h + 0.1 + e * Math.sin(t)]; if (on) cb(on, pt, 0.005); on = pt; } } } }
  }
  function kapi(M) {
    const w = 0.79, ic = yayN(w, 0.5, 2.1, 0.12, 28), dis = yayN(w + 0.2, 0.68, 2.12, 0.12, 28), z = -0.2; kemerTas(Y("Tas"), M, ic, dis, 11, 0.012, () => tk(1.03), { derz: kar(R.derz, KG), bos: 0.002 }); profil(Y("Duz"), M, dis, [[-0.02, 0.012, 0.8], [-0.02, 0.05, 1.02], [0.03, 0.055, 1.02], [0.04, 0.03, 0.7], [0.075, 0.03, 0.98], [0.085, 0, 0.7]], sl());
    const p = [[-w, 0], ...ic, [w, 0]]; yanlar("svDuz", M, p, 0.012, z, sl(0.78)); kutu("svDuz", M, 0, -0.2, 2 * w + 0.2, 0.2, z, 0.16, R.harpusta[0]);
    // Yivli ayaklar
    for (const s of [-1, 1]) { const x = s * 1.24; kutu("svTas", M, x, -0.3, 0.42, 3.12, 0, 0.06, tk()); for (const u of [-0.09, 0.09]) { kutu("svDuz", M, x + u, 0.32, 0.075, 2.36, 0.045, 0.062, sl(0.62)); for (const e of [-1, 1]) kutu("svDuz", M, x + u + e * 0.044, 0.32, 0.014, 2.36, 0.06, 0.078, sl(1.02)); } for (const [h, b, e, q] of [[2.8, 0.05, 0.47, 0.085], [2.85, 0.05, 0.5, 0.11], [2.9, 0.09, 0.54, 0.14]]) kutu("svDuz", M, x, h, e, b, 0, q, tk(1.03)); kutu("svDuz", M, x, -0.3, 0.48, 0.5, 0, 0.085, tk(0.95)); }
    // Turuncu ahşap doğrama: kemerli üst pencere, camlı iki kanat (kapalı)
    const e = 0.07, C1 = R.ahsap, ich = [[-w, 0], ...ic, [w, 0]], icd = [[-w + e, 0], ...yayN(w - e, 0.5 - e, 2.1, 0.12, 28), [w - e, 0]]; pano("svAhsap", M, ich, z + 0.05, C1, undefined, [icd.map(([u, h]) => [u, Math.max(h, 0.002)])]); yanlar("svAhsap", M, icd, z + 0.05, z - 0.03, kar(C1, 0.7)); pano("svCam", M, icd, z - 0.02); kutu("svAhsap", M, 0, 2.04, 2 * w, 0.1, z - 0.03, z + 0.07, C1); kutu("svAhsap", M, 0, 0, 0.035, 2.04, z - 0.02, z + 0.055, kar(C1, 0.8));
    for (const s of [-1, 1]) { const x = s * 0.365; for (const [u, h, a, b] of [[x - 0.3, 0.02, 0.1, 2.02], [x + 0.3, 0.02, 0.1, 2.02], [x, 0.02, 0.62, 0.16], [x, 0.98, 0.62, 0.14], [x, 1.92, 0.62, 0.12]]) kutu("svAhsap", M, u, h, a, b, z - 0.02, z + 0.035, C1); kutu("svAhsap", M, x, 0.18, 0.5, 0.8, z - 0.02, z + 0.012, kar(C1, 0.86)); kutu("svAhsap", M, x, 0.27, 0.34, 0.62, z, z + 0.028, C1); kutu("svDemir", M, s * 0.075, 1.0, 0.03, 0.16, z + 0.03, z + 0.06, R.pirinc); }
    // Ad levhası ve küçük pirinç levha
    kutu("svDuz", M, -0.06, 3.17, 1.66, 0.34, 0, 0.03, sl(0.8)); pano("svAd", M, D4(-0.87, 0.75, 3.19, 3.49), 0.033, [1, 1, 1], (u, h) => [(u + 0.87) / 1.62, (h - 3.19) / 0.3]); kutu("svDuz", M, 0, 2.86, 0.34, 0.2, 0, 0.02, [0.72, 0.5, 0.26]);
  }
  function cevre() {
    // Sokağa inen moloz taş istinat duvarı, taş harpuşta, demir parmaklık
    const X = 8, F = (u, h, z = 0) => W(u, BD - z, h), G2 = (u, h, z = 0) => W(-u, BD + 0.38 + z, h), dip = -2.4; moloz(F, dip, -0.02, -X, X, R.bazalt, R.harc, { boy: [0.18, 0.3], en: [0.22, 0.5], ton: (u, h) => 0.92 + 0.1 * Math.sin(u + h * 2) }); pano("svDuz", G2, D4(-X, X, -0.3, 0), 0, R.harc); for (const s of [-1, 1]) { const M = (u, h, z = 0) => W(s * (X + z), BD + 0.19 + s * u, h); moloz(M, dip, -0.02, -0.19, 0.19, R.bazalt, R.harc); }
    for (let u = -X; u < X - 0.01; u += 0.8) S.kutu("svTas", P(u + 0.4, BD + 0.19), e0, g - 0.02, 0.79, 0.52, 0.12, kar(sec(R.harpusta), 0.95 + r() * 0.1), 0.8);
    // Yan duvarlar: bahçeyi komşudan ayıran alçak set
    for (const s of [-1, 1]) { const M = (u, h, z = 0) => W(s * (X + z), s * u, h); moloz(M, dip, 0.02, s > 0 ? BD + 0.38 : -7.2, s > 0 ? 7.2 : -BD - 0.38, R.bazalt, R.harc, { boy: [0.24, 0.36], en: [0.3, 0.6] }); S.kutu("svTas", P(s * (X - 0.12), 0.45), n0, g - 0.05, 13.6, 0.34, 0.13, R.harpusta[1]); } { const M = (u, h, z = 0) => W(-u, 7.2 + z, h); moloz(M, dip - 1.4, 0.02, -X, X, R.bazalt, R.harc, { boy: [0.26, 0.38], en: [0.34, 0.66] }); S.kutu("svTas", P(0, 7.08), e0, g - 0.05, 2 * X, 0.34, 0.13, R.harpusta[2]); }
    const c = R.demir, b0 = BD + 0.19, V = (a, h) => W(a, b0, h), dg = 0.1; for (const h of [0.27, 0.8]) cubuk(S, "svDemir", V(-X + 0.1, h), V(X - 0.1, h), 0.016, c, 6); const nb = Math.round((2 * X - 0.2) / 0.205); for (let i = 0; i <= nb; i++) { const a = -X + 0.1 + (i * (2 * X - 0.2)) / nb, p = P(a, b0); if (i % 16 === 0) { S.torna("svDemir", p, [[0.07, g + dg], [0.07, g + dg + 0.03], [0.026, g + dg + 0.05], [0.026, g + 0.58], [0.036, g + 0.6], [0.036, g + 0.72], [0.026, g + 0.74], [0.026, g + 1.02], [0.045, g + 1.05], [0.045, g + 1.1], [0.01, g + 1.14]], 10, c); continue; } cubuk(S, "svDemir", V(a, 0.2), V(a, 0.97), 0.0085, c, 5); S.torna("svDemir", p, [[0.004, g + 0.95], [0.021, g + 0.99], [0.018, g + 1.03], [0.002, g + 1.09]], 6, R.bakir); if (!cep) S.torna("svDemir", p, [[0.006, g + 0.47], [0.02, g + 0.5], [0.02, g + 0.53], [0.006, g + 0.56]], 6, R.bakir); }
    // Bahçe döşemesi, yıkanmış kireçli servi dibi, duvar dibinde otlar
    S.b("svYol").duz(Dk(-X + 0.1, X - 0.1, BD + 0.38, 7.1), null, g + 0.005, kar([1, 1, 1], 0.95), 4); S.torna("svDuz", P(-7.1, -4.9), [[0.74, g - 0.1], [0.68, g + 0.5], [0.65, g + 0.85]], 14, [0.84, 0.82, 0.76]); for (let i = 0; i < (cep ? 20 : 70); i++) { const a = -X + r() * 2 * X, q = P(a, BD - 0.06 - r() * 0.1); ot(Y("Ot"), [...q, S.h(...P(a, BD - 0.3))], 0.07 + r() * 0.08, r, R.yaprak, 4); }
  }
  o.yap = () => { govde(); cevre(); const X = { P, ab, g }, kb = [0.12, 0.125, 0.11];
    ciplak(S, X, "svDuz", -7.1, -4.9, 0, 14.5, 0.62, kb, r, { dal: 3, kat: 5, ilk: 0.42, yat: 0.24 });
    // Duvarın dışında budanmış, eğri gövdeli ağaç ve trafik levhası
    { const L = [[2.7, 0, 0.21], [2.75, 1.0, 0.19], [2.35, 2.1, 0.18], [2.0, 3.2, 0.17], [2.02, 4.2, 0.19], [2.1, 4.7, 0.23]], b = BD - 1.25, z = S.h(...P(2.7, b)) - 0.1, N = ([a, h]) => [...P(a, b), z + h], c = [0.24, 0.2, 0.16]; for (let i = 1; i < L.length; i++) cubuk(S, "svDuz", N(L[i - 1]), N(L[i]), L[i][2], kar(c, 0.85 + r() * 0.3), cep ? 6 : 10); for (let i = 0; i < (cep ? 24 : 70); i++) { const y = r() * 2 * PI, e = r() * 1.5, q = N([2.1, 4.3 + r() * 0.5]), l = 0.25 + r() * 0.35; cubuk(S, "svDuz", q, [q[0] + Math.cos(y) * Math.sin(e) * l, q[1] + Math.sin(y) * Math.sin(e) * l, q[2] + Math.cos(e) * l], 0.022, kar(c, 0.7 + r() * 0.5), 4); }
      const h0 = 2.7, T1 = (h, d) => [...P(1.45, b + 0.35 + d), z + h]; cubuk(S, "svDemir", T1(0, 0), T1(3.0, 0), 0.03, [0.5, 0.52, 0.53], 7); for (const [q, d, k] of [[0.3, -0.05, [0.62, 0.03, 0.04]], [0.23, -0.06, [0.03, 0.14, 0.5]]]) for (let i = 0; i < 24; i++) { const a = (i / 24) * 2 * PI, e = ((i + 1) / 24) * 2 * PI, V2 = (f, w) => [...P(1.45 + Math.cos(f) * w, b + 0.35 + d), z + h0 + Math.sin(f) * w]; for (const [m, n] of [[a, e], [e, a]]) S.b("svDuz").dort(V2(m, 0), V2(m, q), V2(n, q), V2(n, 0), [0, 0, 0.1, 0, 0.1, 0.1, 0, 0.1], k); } }
    komsu(S, X, [-19, -11.5, -4, 8], 0, 9.5, { yuz: "apartman", renk: [0.86, 0.66, 0.36], cati: "kirma" }); komsu(S, X, [11.5, 21, -3, 9], -0.5, 10.5, { yuz: "apartman", renk: [0.72, 0.8, 0.84], cati: "kirma" }); };
  return o;
}
