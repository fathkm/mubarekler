// ÜRYANÎZÂDE AHMED ESAD EFENDİ TÜRBESİ (Eyüpsultan, Camii Kebir Caddesi; 1889 sonrası): mermer kaplı, sivri kemerli tek pencereli ampir cephe; dişli saçak, delikli mermer korkuluk, arkasında alçak kurşun kubbe; pembe sıvalı yan duvar.
// Dayanak: Karakalem'in Commons'taki iki fotoğrafı. Kamera konumu, yandaki Siyavuş Paşa Türbesi'nin bu depoda çözülmüş ölçülerine dayanılarak bulundu; cephenin yeri, yönü ve bütün ölçüleri bu kameradan hesaplandı.
// Tahminler: görünmeyen sol ve arka yüz (sağ yanın eşi, sade), kubbenin gövdesi (yalnız tepesi görünüyor), soldaki taş duvarla ahşap kulübenin boyu. İçinin fotoğrafı yok: içi yapılmadı. Karşıdaki sokak lambası bakışı kestiği için çizilmedi; duvardaki kâğıt levhalar da.
// Yerel eksen: a cepheye bakanın sağına, b dışarı; (0, 0) türbenin ortası, 0 kotu avlu kapısının önü.
import { cevreEkle, yama, yaprakLamba, yesillik } from "./bulut-d-cevre.js";
import { yum } from "./bursa-ortak.js";
import { ayikla } from "./fatma-hanim-ortak.js";
import { sivF } from "./ahmed-gazi-becin-ortak.js";
import { kar, PI, profil, aralikAc } from "./cimcime-ortak.js";
import { dik, eskime, kubbe, lokma, orgu } from "./surici-orgu.js";
import { eksen, sahneO, bosalt, takimla } from "./sahabe-ortak.js";
import { D4, kapa, duvarSil } from "./vezir-ortak.js";
import { otlar, kemN } from "./sekiz-ortak.js";
import { kirSer } from "./bulut-d-ortak.js";
import { siyavusCiz } from "./uryanizade-komsu.js";
import { urMalzeme, R } from "./uryanizade-doku.js";

const AZ = 201.3, C0 = [-0.73, 1.1], SY = [13.2, 2.8], E = 2.98, F = 3.375; // cephenin yönü, türbenin ortası, Siyavuş Paşa'nın ortası, yarı en, yarı derinlik
const rampa = (a) => Math.min(1.35, Math.max(0, 0.5 - 0.147 * a)); // cephe boyunca sola yükselen kaldırım
export function uryanizade(S) {
  const X = eksen(S, C0, AZ, [17, 15], 0.05), { ab, W, P, g } = X, cep = !!S.cep, sm = (t) => { t = Math.min(1, Math.max(0, t)); return t * t * (3 - 2 * t); };
  const kot = (a, b) => rampa(a) * sm((b + 1) / 3); // arka bahçeye doğru düzleşir
  const o = sahneO(S, X, {
    yari: 6.2, tepe: 8.8, vakit: "ogle", icKat: g, icMalzeme: () => urMalzeme(S.cep), hedefKay: P(0.9, 2.2), bakisAyar: { u: 0.22, e: 0.05, d: 13.5, dik: { s: 0.1, e: 0.09, d: 21 } }, yayDar: [-8, 5],
    serbest: (x, y) => { const [a, b] = ab(x, y); if (Math.abs(a) < E + 0.5 && Math.abs(b) < F + 0.5) return false; if (Math.hypot(x - SY[0], y - SY[1]) < 8.7) return false; return (a < -E && a > -9 && b < F + 0.4 && b > -3) || (a < 5 && a > -10 && b > 0 && b < 11) ? false : undefined; }, dolu: [X.pol([[-E - 0.2, -F], [E + 0.2, -F], [E + 0.2, F + 0.2], [-E - 0.2, F + 0.2]]), X.pol([[-9, F - 1.1], [-E, F - 1.1], [-E, F - 0.3], [-9, F - 0.3]]), Array.from({ length: 16 }, (_, i) => [SY[0] + 8.2 * Math.cos((i * PI) / 8), SY[1] + 8.2 * Math.sin((i * PI) / 8)]), [[-12.1, -5.4], [-6.6, -5.4], [-6.6, -4.1], [-12.1, -4.1]].map(([x, y]) => [SY[0] + x, SY[1] + y])],
    sil: (b) => { const [a, c] = ab(...b.m), [x, y] = [b.m[0] - SY[0], b.m[1] - SY[1]], z = Math.min(...b.p.map(([p, q]) => Math.hypot(p - SY[0], q - SY[1]))); return Math.hypot(a, c) < 5.5 || Math.hypot(x, y) < 7 || (x < 8 && x > -30 && y < -12 && z < 24); }, // karşı sıradaki yapı açılış bakışını kestiği için çizilmez
    alan: [["tasZ", [[2.0, -4.2], [6, -2.4], [17, -6], [17, -20], [-4, -20], [-1.5, -11]].map(([x, y]) => [x, y])], ["mermerZ", X.pol([[-9.5, F], [3.4, F], [3.8, 5.2], [4.2, 9.5], [-9.5, 9.5]])], ["cim", X.pol([[-9.5, 2.2], [-9.5, -9], [6, -9], [6, -3.6], [-3.2, -3.6], [-3.2, 2.2]])]],
    agac: [["cinar", ...P(-6.5, -6.2), 1.95], ["cinar", ...P(-0.5, -9.5), 1.7], ["servi", ...P(4.6, -3.4), 0.62], ["cinar", ...P(-12, -1.5), 0.95]], yuru: [...P(8.5, 9), ...P(15, 7.5)]
  });
  const y0 = X.yer; o.yer = (x, y, h) => { const [a, b] = ab(x, y), d = Math.hypot(Math.max(0, Math.abs(a) - 10), Math.max(0, b - 10)); return y0(x, y, h) + (kot(a, b) - 0.02 - (b > 3 && b < 9.6 && a > -9.6 && a < 3.6 ? (a > 0 && b > 4 ? (a > 1 ? 0.3 : 0.22) : 0.08) : 0)) * (1 - yum(0, 7, d)) * (b > 3 || a < -2.5 ? 1 : 0); };
  o.ziyaret = () => [
    { yol: [W(5.6, 14.6, 1.7), W(4.4, 13.0, 1.7)], bak: W(0.3, F, 3.9), ad: "Üryanîzâde Ahmed Esad Efendi Türbesi", yazi: "II. Abdülhamid’in on yılı aşkın şeyhülislâmıydı, 17 Ocak 1889’da vefat etti. Türbe ampir üslubunda, kare planlı ve tek kubbelidir; kitabesi yoktur. Mimarı kesin bilinmez." },
    { yol: [W(2.6, 9.2, 1.75), W(1.4, 8.0, 1.85)], bak: W(0, F, 3.8), ad: "Mermer cephe", yazi: "Cepheyi ince mermer dikmeler bölmelere ayırır. Ortadaki sivri kemerli pencere silmeli bir çerçevenin içindedir. Yokuş sola doğru yükseldiği için duvarın kaba taş temeli sağda daha çok açıkta kalır." },
    { yol: [W(-0.4, 7.4, 2.0), W(-0.6, 6.7, 2.1)], bak: W(-0.3, F, 5.9), ad: "Saçak ve korkuluk", yazi: "Dişli saçağın üstünde, iki sıra yuvarlak delikli mermer korkuluk vardır. Alçak kurşun kubbe onun arkasında kalır, sokaktan yalnız tepesi görünür." },
    { yol: [W(4.6, 9.6, 1.7), W(5.9, 8.2, 1.7)], bak: W(4.8, 1.5, 2.6), ad: "Pembe duvar ve avlu kapısı", yazi: "Yan yüz pembe sıvalıdır. Sağdaki ahşap kapı Siyavuş Paşa Türbesi’nin avlusuna açılır. İçeride üç ahşap sanduka olduğu yazılıdır; içinin fotoğrafı bulunmadığı için ziyaret burada biter. Burada bir Fâtiha okunur." }
  ];
  o.insan = () => []; duvarSil(S, (x, y) => { const [a, b] = ab(x, y); return a > -11 && a < 26 && b > -8 && b < 14; }); takimla(S, "ur", o, R.duvar, R.duvarH, 1889); const { r, T_: T } = o, { Y, pano, yanlar, kutu, sec } = T, mr = "urMermer", c = (K = R.mermer) => kar(sec(K), 0.97 + r() * 0.05), uvD = (k) => (u, h) => [h / 2.6 + k * 0.37, u / 2.0 + k * 0.23], uv = (k) => (u, h) => [u / 2.3 + k * 0.37, h / 2.3 + k * 0.21];
  const WN = { w: 0.7, a: 2.06, y: 3.72, H: 1.1 };
  /* ---------- Mermer cephe ---------- */
  function cephe() {
    const M0 = X.hat([-E, F], [E, F]), M = (u, h, d = 0) => M0(u + E, h, d), kemer = (e, k = 0) => kemN("siv", WN.w + e, WN.H + e * 1.02, WN.y, 30).map(([u, h]) => [u, h + k]), Fp = (e, a = WN.a) => [[-WN.w - e, a], [WN.w + e, a], ...kemer(e).slice().reverse()];
    // Eğimli kaldırımın üstünde kalan kaba taş temel
    orgu(Y("Tas"), Y("Harc"), M, { u0: -E, u1: E, h0: -0.3, h1: 0.85, boy: [0.26, 0.4], en: [0.6, 1.5], g: 0.007, kose: 0.03, oyn: 0.012, pah: 0.02, kal: [-0.02, 0.02], dip: -0.03, K: R.temel, harc: R.harc, r, ara: 0.14 }); kirSer(T, "urKirK", M, [-E, E, -0.2, 0.85], undefined, 0.2, 0.026, 5);
    // Kaide: çıkıntılı alt sıra, üç büyük levha, üstte ince silme
    for (const [a, b] of [[-E - 0.06, -1.14], [-1.14, 0.95], [0.95, E + 0.06]]) { const k = r() * 5, q = c(R.kaide); pano(mr, M, D4(a + 0.003, b - 0.003, 0.84, 1.12), 0.06, q, uv(k)); pano(mr, M, D4(a + 0.003, b - 0.003, 1.12, 1.98), 0.03, c(R.kaide), uv(k + 2)); kutu("urDuz", M, a, 0.85, 0.008, 1.12, 0.0, 0.062, kar(R.harc, 1.1)); }
    kutu("urDuz", M, 0, 0.82, 2 * E + 0.12, 0.02, -0.1, 0.058, kar(R.silme, 0.55)); profil(Y("Duz"), M, [[-E - 0.06, 1.12], [E + 0.06, 1.12]], [[-0.005, 0.06, 0.8], [0.0, 0.058, 1.03], [0.03, 0.03, 0.8]], R.silme); profil(Y("Duz"), M, [[-E - 0.07, 1.94], [E + 0.07, 1.94]], [[0, 0.03, 0.62], [0.015, 0.06, 0.85], [0.045, 0.075, 1.03], [0.075, 0.075, 1.0], [0.09, 0.02, 1.02]], R.silme);
    // Zemin levhaları: yan bölmeler, üst bölmeler
    const del = [Fp(0.02)]; pano("urDuz", M, D4(-E, E, 2.02, 6.05), -0.06, R.silme, undefined, [[...Fp(0.24, 2.03)]]);
    for (const [a, b, k] of [[-2.58, -1.2, 1], [1.28, 2.74, 4]]) { pano(mr, M, D4(a, b, 2.24, 5.19), -0.035, c(R.pano), uvD(k)); kirSer(T, "urKir", M, [a, b, 2.24, 5.19], undefined, k * 0.21, -0.028, 2.6); profil(Y("Duz"), M, [[a, 2.24], [a, 5.19], [b, 5.19], [b, 2.24], [a, 2.24]], [[0.0, 0.0, 0.8], [0.02, -0.012, 1.02], [0.05, -0.03, 0.85], [0.055, -0.036, 0.7]].map(([q, d, t]) => [-q, d, t]), R.silme); kutu("urDuz", M, (a + b) / 2, 2.02, b - a + 0.08, 0.225, -0.06, 0.03, c()); }
    for (const [a, b, k] of [[-2.55, -1.18, 2], [-0.88, 0.99, 7], [1.34, 2.72, 5]]) { pano(mr, M, D4(a, b, 5.42, 5.86), -0.05, kar(c(R.pano), 0.9), uv(k)); kirSer(T, "urKir", M, [a, b, 5.3, 5.86], undefined, k * 0.17, -0.044, 2.6); }
    // Dikmeler: köşelerde geniş, ortada pencerenin iki yanında; her biri ince pahlı
    const dik2 = (a, b, h0, h1, d) => { kutu(mr, M, (a + b) / 2, h0, b - a, h1 - h0, -0.06, d, c()); kutu("urDuz", M, (a + b) / 2, h0, b - a - 0.07, h1 - h0, d - 0.01, d + 0.012, c()); };
    for (const [a, b] of [[-E, -2.62], [-1.2, -0.96], [1.02, 1.28], [2.77, E]]) { dik2(a, b, 2.02, 5.2, 0.045); dik2(a, b, 5.41, 5.88, 0.045); }
    profil(Y("Duz"), M, [[-E - 0.03, 5.17], [E + 0.03, 5.17]], [[0, 0.02, 0.6], [0.015, 0.06, 0.85], [0.05, 0.07, 1.02], [0.17, 0.07, 1], [0.19, 0.085, 0.85], [0.23, 0.085, 1.03], [0.245, 0.03, 1.02]], R.silme);
    pencere(M, Fp, kemer, del); sacak(M, -E, E); kirSer(T, "urKir", M, [-E, E, 0.84, 1.96], undefined, 0.55, 0.066, 5.6);
  }
  function pencere(M, Fp, kemer) {
    const e = 0.95, h1 = 5.1; // çerçevenin dışı: üstte ve sağda duvardan ayrık duran koyu aralık
    kutu("urDuz", M, 0.02, h1, 1.95, 0.022, -0.055, 0.004, kar(R.harc, 0.45)); kutu("urDuz", M, 0.985, 2.04, 0.022, 3.06, -0.055, 0.004, kar(R.harc, 0.45));
    pano("urDuz", M, D4(-e, e, 2.03, h1), 0.0, R.silme, undefined, [Fp(0.17, 2.031 + 0.01)]); profil(Y("Duz"), M, [[-e, 2.03], [-e, h1], [e, h1], [e, 2.03]], [[0, 0.0, 0.8], [-0.0, 0.05, 1.02], [-0.06, 0.05, 1], [-0.075, 0.03, 0.8], [-0.1, 0.028, 0.95], [-0.115, 0.0, 0.75]].map(([q, d, t]) => [-q, d, t]).map(([q, d, t]) => [-Math.abs(q), d, t]), R.silme);
    // Kemer köşeliklerinde ince çerçeve çizgisi
    for (const s of [-1, 1]) { const f = sivF(WN.w + 0.24, WN.H + 0.25, WN.y, 0), L = []; for (let i = 0; i <= 10; i++) { const u = 0.2 + (i / 10) * 0.56; L.push([s * u, f(s * u) + 0.045]); } L.push([s * 0.79, 4.93], [s * 0.2, 4.93], L[0]); const Q = L.filter((q) => q[1] < 4.94); if (Q.length > 4) profil(Y("Duz"), M, Q, [[-0.012, 0.0, 0.7], [0, 0.016, 1.05], [0.012, 0.0, 0.75]], R.silme); }
    // Söve ve kemer: iki kademeli kalın silme, üzengide küçük bilezik
    const L = [[-WN.w - 0.02, 2.04], ...kemer(0.02), [WN.w + 0.02, 2.04]]; profil(Y("Duz"), M, L, [[-0.02, -0.18, 0.55], [0, 0.02, 0.8], [0.02, 0.05, 1.03], [0.07, 0.055, 1], [0.08, 0.03, 0.75], [0.1, 0.035, 0.98], [0.15, 0.03, 1], [0.165, 0.0, 0.72]], R.silme); yanlar("urDuz", M, kapa(Fp(0.02, 2.04)), 0.02, -0.34, kar(R.silme, 0.72)); for (const s of [-1, 1]) kutu("urDuz", M, s * (WN.w + 0.08), WN.y - 0.03, 0.18, 0.045, 0.02, 0.065, R.silme);
    kutu("urDuz", M, 0.02, 2.0, 1.95, 0.045, -0.3, 0.05, R.silme); pano("urCam", M, Fp(0.02, 2.04), -0.32, [0.7, 0.62, 0.55]);
    // Ahşap doğrama ve lokmalı demir parmaklık
    for (const u of [-0.02]) kutu("urBoya", M, u, 2.04, 0.06, 2.72, -0.31, -0.27, kar(R.ahsap, 0.16)); for (const h of [2.9, 3.72]) kutu("urBoya", M, 0, h, 1.4, 0.05, -0.31, -0.27, kar(R.ahsap, 0.16)); lokma(S, "urBoya", M, -WN.w + 0.03, WN.w - 0.03, 2.06, WN.y + WN.H, -0.1, R.demir, { a: 0.148, q: 0.011, k: 0.021, f: sivF(WN.w - 0.03, WN.H - 0.05, WN.y, 0) });
  }
  /* ---------- Saçak ve delikli korkuluk (cephede ve yan yüzlerde aynı) ---------- */
  function sacak(M, u0, u1, kal = 1) {
    const L = u1 - u0, uz = [[u0 - 0.02, 0], [u1 + 0.02, 0]], pr = (h, K, t = 1) => profil(Y("Duz"), M, uz.map(([u]) => [u, h]), K, kar(R.silme, t)); void kal;
    pr(5.86, [[0, 0.0, 0.7], [0.02, 0.05, 0.9], [0.07, 0.06, 1.02], [0.08, 0.035, 0.75], [0.13, 0.04, 0.98], [0.15, 0.03, 0.85]]); pano("urDuz", M, D4(u0 - 0.02, u1 + 0.02, 5.98, 6.3), 0.035, kar(R.silme, 0.72));
    const n = Math.round(L / 0.2), w = L / n; for (let i = 0; i < n; i++) { const u = u0 + (i + 0.5) * w; kutu("urDuz", M, u, 6.08, w * 0.5, 0.2, 0.03, 0.15, kar(R.silme, 0.97 + r() * 0.05)); kutu("urDuz", M, u, 6.05, w * 0.36, 0.05, 0.03, 0.11, R.silme); }
    pr(6.27, [[0, 0.03, 0.6], [0.0, 0.16, 0.75], [0.03, 0.17, 1.02], [0.045, 0.15, 0.85]]); pano("urDuz", M, D4(u0 - 0.15, u1 + 0.15, 6.31, 6.5), 0.145, kar(R.silme, 0.84));
    // Dil sırası: yan yana dik duran yuvarlak uçlu kabartmalar
    const m = Math.round((L + 0.28) / (cep ? 0.2 : 0.125)), q = (L + 0.28) / m; for (let i = 0; i < m; i++) { const u = u0 - 0.14 + (i + 0.5) * q, k = q * 0.4, V = [[u - k, 6.33], [u + k, 6.33], [u + k, 6.42], [u + k * 0.7, 6.465], [u, 6.485], [u - k * 0.7, 6.465], [u - k, 6.42]]; pano("urDuz", M, V, 0.172, R.silme); if (!cep) { yanlar("urDuz", M, kapa(V), 0.172, 0.145, kar(R.silme, 0.75)); kutu("urDuz", M, u, 6.34, k * 0.5, 0.09, 0.172, 0.178, kar(R.silme, 0.78)); } }
    pr(6.48, [[0, 0.14, 0.6], [0.01, 0.2, 0.8], [0.05, 0.215, 1.02], [0.09, 0.2, 0.95], [0.1, 0.02, 1]]);
    // Korkuluk: köşe babaları arasında üç levha, her birinde iki sıra şaşırtmalı delik
    const k = Math.max(1, Math.round(L / 1.95)), W0 = L / k; kutu("urDuz", M, (u0 + u1) / 2, 6.57, L + 0.2, 0.07, -0.08, 0.13, R.korkuluk); kutu("urDuz", M, (u0 + u1) / 2, 7.17, L + 0.2, 0.06, -0.08, 0.13, kar(R.korkuluk, 1.03));
    for (let i = 0; i <= k; i++) kutu("urDuz", M, u0 + i * W0, 6.6, i % k ? 0.09 : 0.16, 0.6, -0.08, 0.115, R.korkuluk);
    for (let i = 0; i < k; i++) { const a = u0 + i * W0, b = a + W0, D = []; for (const [h, f] of [[7.03, 0], [6.83, 0.5]]) for (let j = 0; j < 7; j++) { const u = a + ((j + 0.55 + f * 0.8) / 7.6) * W0; if (u > b - 0.12) continue; D.push(Array.from({ length: cep ? 8 : 14 }, (_, z) => [u + 0.047 * Math.cos((z / (cep ? 4 : 7)) * PI), h + 0.047 * Math.sin((z / (cep ? 4 : 7)) * PI)])); } const V = D4(a, b, 6.62, 7.19); pano("urDuz", M, V, 0.07, R.korkuluk, undefined, D); pano("urDuz", M, V, -0.02, kar(R.korkuluk, 0.8), undefined, D); for (const d of D) yanlar("urDuz", M, kapa(d), 0.07, -0.02, kar(R.korkuluk, 0.72)); }
    kirSer(T, "urKir", M, [u0 - 0.1, u1 + 0.1, 6.55, 7.22], undefined, 0.1, 0.136, 14);
  }
  /* ---------- Yan ve arka yüzler, çatı ---------- */
  function yanlarCiz() {
    [[[E, F], [E, -F]], [[E, -F], [-E, -F]], [[-E, -F], [-E, F]]].forEach(([p, q], i) => { const M = X.hat(p, q), L = M.l, bas = i === 0; orgu(Y("Tas"), Y("Harc"), M, { u0: 0, u1: L, h0: -0.3, h1: 1.1, boy: [0.26, 0.4], en: [0.4, 1.0], g: 0.007, kose: 0.03, oyn: 0.012, pah: 0.02, kal: [0, 0.02], dip: -0.012, K: R.duvar, harc: R.duvarH, r, ara: 0.14 }); pano(mr, M, D4(-0.06, L, 1.1, 1.98), 0.05, kar(R.korkuluk, 0.96), uv(i)); kirSer(T, "urKirK", M, [0, L, 0, 1.1], undefined, 0.4, 0.03, 5); profil(Y("Duz"), M, [[-0.07, 1.94], [L, 1.94]], [[0, 0.05, 0.62], [0.015, 0.07, 0.85], [0.045, 0.085, 1.03], [0.09, 0.02, 1.02]], R.silme);
      const N = bas ? [0.88, 1.95, 3.0, 5.12] : null; pano("urSiva", M, D4(0, L, 2.0, 5.95), 0, R.pembe, undefined, N ? [D4(...N)] : undefined); if (N) { pano("urSiva", M, D4(...N), -0.1, kar(R.pembe, 0.93)); yanlar("urSiva", M, kapa(D4(...N)), 0, -0.1, kar(R.pembe, 0.75)); } if (i !== 1) kutu(mr, M, bas ? 0.09 : L - 0.09, 2.0, 0.18, 3.9, -0.02, 0.012, R.mermer[2]); sacak(M, 0, L); });
    S.b("urKursun").duz(X.pol([[-E, -F], [E, -F], [E, F], [-E, F]]), null, g + 6.66, R.kursun, 4); const O = P(0, 0); S.torna("urKursun", O, [[2.62, g + 6.6], [2.62, g + 6.95], [2.7, g + 6.98], [2.7, g + 7.04]], cep ? 28 : 48, R.kursunK); kubbe(S, "urKursun", O, g + 7.02, 2.62, 1.72, 26, R.kursun, { ara: 0 });
    for (let i = 1; i < 5; i++) { const f = i * 0.29, q = 2.62 * Math.cos(f), h = 7.02 + 1.72 * Math.sin(f); S.torna("urKursun", O, [[q + 0.012, g + h - 0.018], [q + 0.018, g + h + 0.018]], cep ? 28 : 48, kar(R.kursun, 0.88)); }
  }
  /* ---------- Mermer döşeli yokuş ve basamaklar, soldaki taş duvar, ahşap kulübe ---------- */
  function cevre() {
    const kat = (a0, a1, b0, b1, z, en, boy) => { const n = Math.ceil((b1 - b0) / boy); for (let j = 0; j < n; j++) { const v0 = b0 + (j * (b1 - b0)) / n, v1 = b0 + ((j + 1) * (b1 - b0)) / n; for (let a = a0 - r() * en; a < a1;) { const e = a + en * (0.8 + r() * 0.4), p = Math.max(a, a0) + 0.004, q = Math.min(e, a1) - 0.004; a = e; if (q - p < 0.02) continue; const V = (x, y) => W(x, y, z(x)); Y("Yer").dort(V(p, v1 - 0.004), V(q, v1 - 0.004), V(q, v0 + 0.004), V(p, v0 + 0.004), [p / 2, v1 / 2, q / 2, v1 / 2, q / 2, v0 / 2, p / 2, v0 / 2], kar(sec(R.yer), 0.95 + r() * 0.08)); } } Y("Harc").dort(W(a0, b1, z(a0) - 0.006), W(a1, b1, z(a1) - 0.006), W(a1, b0, z(a1) - 0.006), W(a0, b0, z(a0) - 0.006), [0, 0, 1, 0, 1, 1, 0, 1], R.yerH); };
    const z1 = (a) => rampa(a) + 0.03; kat(-9.4, -3.4, F - 0.35, 9.4, z1, 0.9, 0.62); kat(-3.4, 3.4, F - 0.02, 4.6, z1, 0.9, 0.6); kat(-3.4, 0.3, 4.6, 9.4, z1, 0.9, 0.62); kat(0.3, 1.45, 4.6, 9.4, (a) => 0.31 + (1.45 - a) * 0.01, 0.6, 0.9); kat(1.45, 3.6, 4.6, 9.4, (a) => 0.16 + (3.6 - a) * 0.01, 0.75, 0.7);
    for (const [a, h] of [[0.3, 0.49], [1.45, 0.33], [3.6, 0.19]]) { const M = X.hat([a, 9.4], [a, 4.6]); kutu("urYer", M, 2.4, -0.1, 4.8, h + 0.1, -0.24, 0.02, kar(R.yer[2], 1.03)); kutu("urYer", M, 2.4, h - 0.012, 4.8, 0.03, -0.26, 0.045, R.yer[0]); } { const yan = (a0, a1, b, zu, zd, c, ters) => { const V = [W(a0, b, zd(a0)), W(a1, b, zd(a1)), W(a1, b, zu(a1)), W(a0, b, zu(a0))]; Y("Yer").dort(...(ters ? [V[1], V[0], V[3], V[2]] : V), [0, 0, 1, 0, 1, 0.2, 0, 0.2], c); }, yok = () => -0.3; for (let i = 0; i < 10; i++) yan(-9.4 + i * 0.97, -9.4 + (i + 1) * 0.97, 9.4, z1, yok, kar(sec(R.yer), 0.92)); yan(0.3, 1.45, 9.4, () => 0.32, yok, R.yer[1]); yan(1.45, 3.6, 9.4, () => 0.17, yok, R.yer[3]); yan(0.3, 1.45, 4.6, z1, yok, R.yer[1]); yan(1.45, 3.4, 4.6, z1, yok, R.yer[3]); }
    // Taş bahçe duvarı
    const D = X.hat([-9.4, F - 0.5], [-E, F - 0.5]), DL = D.l; orgu(Y("Tas"), Y("Harc"), D, { u0: 0, u1: DL, h0: 0.2, h1: 2.72, boy: [0.3, 0.44], en: [0.5, 1.2], g: 0.007, kose: 0.025, oyn: 0.01, pah: 0.018, kal: [0, 0.02], dip: -0.012, K: R.duvar, harc: R.duvarH, r, ara: 0.12, ton: eskime(r, { H: 2.7, ak: 0.35, nem: 0.3, leke: 0.1 }) }); kirSer(T, "urKirK", D, [0, DL, 0.6, 2.72], undefined, 0.7, 0.028, 5); kutu("urTas", D, DL / 2, 2.72, DL, 0.16, -0.55, 0.08, kar(R.temel[1], 1.05)); { const A = X.hat([-E, F - 1.0], [-9.4, F - 1.0]); orgu(Y("Tas"), Y("Harc"), A, { u0: 0, u1: DL, h0: -0.2, h1: 2.72, boy: [0.36, 0.5], en: [0.7, 1.3], g: 0.007, kose: 0.02, oyn: 0.01, pah: 0.018, kal: [0, 0.02], dip: -0.012, K: R.duvar, harc: R.duvarH, r, ara: 0 }); }
    // Duvarın ardındaki ahşap kaplı, koyu çatılı kulübe (yaklaşık)
    const K = X.yuzler(-9.0, -4.3, -1.6, 1.4); K.forEach((M, i) => { for (let h = 0.0, j = 0; h < 3.55; h += 0.17, j++) { const k = kar(R.ahsap, 0.85 + r() * 0.3); Y("Boya").dort(M(0, h, 0.02), M(M.l, h, 0.02), M(M.l, h + 0.17, 0), M(0, h + 0.17, 0), [0, 0, 1, 0, 1, 1, 0, 1], k); } void i; }); { const q = [[-9.35, 1.8], [-3.95, 1.8], [-3.95, -2.0], [-9.35, -2.0]], z = (b) => 3.5 + (1.8 - b) * 0.42; const V = q.map(([a, b]) => W(a, b, z(b))); Y("Kursun").dort(...V, [0, 0, 1, 0, 1, 1, 0, 1], R.kiremit); Y("Kursun").dort(...V.map(([x, y, h]) => [x, y, h - 0.09]).reverse(), [0, 0, 1, 0, 1, 1, 0, 1], R.kiremit); for (let i = 0; i < 4; i++) { const a = V[i], b = V[(i + 1) % 4], e = (p) => [p[0], p[1], p[2] - 0.09]; Y("Kursun").dort(e(a), e(b), b, a, [0, 0, 1, 0, 1, 1, 0, 1], kar(R.kiremit, 0.8)); } }
    otlar(S, o, "ur", 90, (z) => { const a = -E + z() * 2 * E; return [a, F + 0.03 + z() * 0.05, rampa(a) + 0.02]; }, R.ot, { boy: [0.03, 0.11] });
  }
  o.yap = () => { const bos = (x, y) => { const [a, b] = ab(x, y); return a > -11 && a < 27 && b > -9 && b < 17; }; aralikAc(S, o, bos); bosalt(S, o, [[-11, 27, -9, 17]]); ayikla(S, o, (x, y) => !bos(x, y)); cephe(); yanlarCiz(); cevre(); siyavusCiz(S, SY, g); };
  void dik;
  // Yapı ile kapı arasındaki yaprak başlıklı lamba, kapı önünün koyu parkesi, bahçe duvarından taşan yeşillik
  cevreEkle(S, o, (q) => { yaprakLamba(S, P(3.95, 1.9), S.h(...P(3.95, 1.9)), 6.7); yama(S, "dcParke", [P(3.75, 9.6), P(13, 9.6), P(13, 2.6), P(3.75, 2.6)], (x, y) => S.h(x, y) + 0.03, "#8d8075"); for (const [a, h, R] of [[-8.4, 2.6, 0.9], [-6.9, 2.5, 0.8], [-5.4, 2.6, 0.75], [-4.2, 2.5, 0.6]]) yesillik(S, P(a, F - 1.0), g + h, { R, H: 1.1, n: 600, K: ["#5b7436", "#718a45", "#465c2b"] }, q); });
  return o;
}
