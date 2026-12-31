// HACI AHMED PAŞA TÜRBESİ (Üsküdar, Doğancılar): sekizgen kesme taş gövde, silme çerçeveli mermer alınlıklı alt pencereler, petekli sivri üst pencereler, geri çekik kasnak, kurşun kubbe; önünde alçak duvarlı hazire.
// Dayanak: Commons'taki "Hacı Ahmed Paşa Türbesi.jpg" (2025). Yer ve çap: OpenStreetMap. Ölçüler fotoğrafın köşelerinden hesaplandı.
// Tahminler: fotoğrafın çekildiği yön (kuzeydoğu; güneşin yerinden, camiyle ortak eksenden), kapının yüzü (fotoğrafta görünmez; metindeki beyaz ve kırmızı mermer kemerle, kıble yüzünün karşısına çizildi), hazirenin arkası. İçinin fotoğrafı bulunamadı: içi yapılmadı.
// Yerel eksen: a dışarıdan bakanın sağına, b dışarı (kuzeydoğu, yola); (0, 0) türbenin ortası, 0 kotu türbenin dibi. Yol 1,65 m aşağıdadır.
import { yum } from "./bursa-ortak.js";
import { cubuk } from "./hudayi.js";
import { kar, profil, aralikAc, yayN, kemerTas } from "./cimcime-ortak.js";
import { duzM, ag } from "./uc-kumbetler-orgu.js";
import { dik, kemB } from "./surici-orgu.js";
import { eksen, sahneO, bosalt, takimla, kirmaCati } from "./sahabe-ortak.js";
import { hazireTas } from "./hazire-tas-ortak.js";
import { D4, kapa, altPen, duvarSil } from "./vezir-ortak.js";
import { cerceve } from "./pasa-ortak.js";
import { sekizGovde, mekikPen, mekikBos, kemN, kemF, hazDuvar, toprak, otlar, derece, calilik } from "./sekiz-ortak.js";
import { hcahMalzeme, R } from "./haci-ahmed-pasa-doku.js";

const AZ = 48, A = 4.2, YOL = -1.65, HD = -0.3, B1 = 9.6, KA = 4.95, SOL = -13, SAG = 12.4, ARK = -5.4; // yüz yönü, yüz uzaklığı, yol kotu, duvar üstü, ön duvar, duvarın köşesi, hazirenin sınırları
const sagS = (b) => (b > -0.3 ? KA + ((B1 - b) / 10.5) * (SAG - KA) : SAG), yk = (a, b) => { const q = Math.max(Math.abs(a), Math.abs(b), (Math.abs(a) + Math.abs(b)) * 0.7071); return 0.2 - 0.52 * yum(5.6, 9.3, q) + 0.05 * Math.sin(a * 1.3) * Math.sin(b * 1.1 + a * 0.4); };
export function haciAhmedPasa(S) {
  const X = eksen(S, [0, 0], AZ, [16, 22], 1.5), { ab, W, P, g } = X, cep = !!S.cep, ic = (a, b) => b < B1 + 0.3 && b > ARK - 0.3 && a > SOL - 0.3 && a < sagS(b) + 0.4;
  const o = sahneO(S, X, {
    yari: 6, tepe: 9.8, vakit: "sabah", icKat: g, icMalzeme: () => hcahMalzeme(S.cep), yama: { m: P(0, 2), y: 22 }, hedefKay: P(0.3, 0.6), bakisAyar: { u: 0.02, e: 0.045, d: 22, dik: { s: 0.02, e: 0.1, d: 31 } }, yayDar: [-10, 0],
    yer: (x, y, h) => { const [a, b] = ab(x, y), d = Math.hypot(Math.max(0, SOL - 1 - a, a - 15), Math.max(0, -13 - b, b - 19)); return g + YOL + (h - g - YOL) * yum(0, 13, d); },
    serbest: (x, y) => { const [a, b] = ab(x, y); return ic(a, b) ? false : undefined; }, dolu: [X.pol([[SOL, ARK], [SAG, ARK], [SAG, 0], [KA, B1], [SOL, B1]]), X.pol([[-3.7, -13.5], [11.4, -13.5], [11.4, -5.9], [-3.7, -5.9]])],
    sil: (b) => { const [a, c] = ab(...b.m); return Math.hypot(a, c) < 6 || (a > -4 && a < 12 && c < -4 && c > -15); }, alan: [["tasZ", X.pol([[SOL - 2, B1 + 0.2], [KA + 0.2, B1 + 0.2], [KA + 6, B1 - 7], [15, B1], [15, 13.4], [SOL - 2, 13.4]])], ["toprak", X.pol([[SOL, ARK], [SAG, ARK], [SAG, 0], [KA, B1], [SOL, B1]])]],
    agac: [["cam", ...P(14.6, 2.6), 1.35], ["cam", ...P(13.6, -7.2), 0.95], ["cinar", ...P(8.3, -4.4), 1.25], ["cinar", ...P(-11.4, -8.4), 1.1], ["cinar", ...P(-15.4, -7.2), 1.25], ["cinar", ...P(-19.5, -5), 1.1], ["servi", ...P(-9.2, -7.4), 0.7]], yuru: [...P(-14, 12), ...P(6, 12)]
  });
  o.ziyaret = () => [
    { yol: [W(2.6, 17.4, 0.1), W(0.6, 15.2, 0.25)], bak: W(0, 0, 4.2), ad: "Hacı Ahmed Paşa Türbesi", yazi: "Üsküdar’da, Doğancılar’dadır. 1584 tarihli kitabesine göre Paşa’nın sağlığında yapılmıştır ve Mimar Sinan’ın eseridir. Bütünüyle kesme taştan, sekizgen ve tek kubbelidir." },
    { yol: [W(-1.4, 13.2, 0.35), W(-2.6, 11.4, 0.75)], bak: W(-3.6, 4.4, 0.6), ad: "Türbenin çevresindeki mezar taşları", yazi: "Türbenin önü alçak bir duvarla çevrili hazire kalıntısıdır. Taşların yazıları fotoğraflardan okunamadığı için üzerlerine yazı yerine bezeme çizildi." },
    { yol: [W(1.5, 11.6, 0.05), W(7.4, 9.8, 0.05)], bak: W(2.4, 2.6, 3.4), ad: "İki sıra pencere", yazi: "Kapı cephesi dışındaki yedi yüz birbirinin eşidir ve iki sıra pencereyle aydınlanır. Alttakiler silme çerçeveli, mermer alınlıklı ve demir parmaklıklı; üsttekiler sivri kemerli ve petek kafeslidir." },
    { yol: [W(4.6, 11.2, 0.05), W(0.6, 10.7, 0.05)], bak: W(0, 4.0, 1.25), ad: "Pencerenin karşısında", yazi: "İçeride Paşa ile ailesinin dört kabri vardır: iki mermer lahit ve iki ahşap sanduka. İçinin fotoğrafı bulunamadığı için ziyaret hazire duvarının önünde, pencerenin karşısında biter. Burada bir Fâtiha okunur." }
  ];
  o.insan = () => []; duvarSil(S, (x, y) => { const [a, b] = ab(x, y); return a > SOL - 2 && a < 15 && b > -15 && b < 14; });
  takimla(S, "hcah", o, R.tas, R.harc, 1584); const { r, T_: T } = o, { Y, sec, pano, yanlar, kutu } = T, Hz = hazireTas(S, "hcah", T, r), TM = { ...T, kutu: (ad, ...q) => kutu(ad === "hcahDuz" ? "hcahMermer" : ad, ...q) };
  const UP = { w: 0.43, a: 3.72, y: 4.94, H: 0.5, g: 0.3, n: 9, der: 0.15, kas: "bas", k: 1.1, p: 0.245, q: 0.08, qy: 0.1, s: 0.2, yuv: 0.55, c: R.tas, cp: R.petek, kenar: 0.035, arkaR: [2.6, 2.5, 2.4] };
  function yuz(k, { M }) {
    const kapi = k === 6; // kuzeybatı yüzü: kapı (tahmin)
    const fw = 1.1, fh = 3.3, w = 0.5, ay = 2.1, aH = 0.7, aw = 0.86, N = (q, z) => kemN("bas", q, z, ay).slice();
    return { bos: [...(kapi ? [] : mekikBos(UP)), dik(0, aw, -0.7, ay), kemB(0, aw + 0.24, ay, ay, aH + 0.3, kemF("siv", aw + 0.24, aH + 0.3), aw + 0.24)], ciz() {
      cerceve(Y("Duz"), M, -fw + 0.1, fw - 0.1, -0.1, fh - 0.18, 0.11, 0.06, R.silme); cerceve(Y("Duz"), M, -fw + 0.24, fw - 0.24, -0.1, fh - 0.33, 0.045, 0.035, kar(R.silme, 0.94)); for (const [q, h, b, d] of [[0.02, fh - 0.08, 0.05, 0.06], [0.06, fh - 0.03, 0.05, 0.1], [0.04, fh + 0.02, 0.03, 0.08]]) kutu("hcahDuz", M, 0, h, 2 * (fw + q), b, -0.05, d, kar(R.silme, 0.98));
      // Alınlık: damarlı mermer; çevresinde kemer taşları
      const F = [[-aw + 0.02, ay - 0.12], [aw - 0.02, ay - 0.12], ...N(aw - 0.02, aH - 0.02).reverse()]; { const G = aw + 0.3, t = ay + aH + 0.42; pano("hcahTas", M, [[-G, ay], ...N(aw, aH), [G, ay], [G, t], [-G, t]], -0.004, R.tas[1]); } kemerTas(Y("Tas"), M, N(aw, aH), kemN("siv", aw + 0.24, aH + 0.3, ay), 9, 0.004, () => kar(sec(R.tas), 0.98 + r() * 0.05), { dd: 0.012, bos: 0.004, derz: kar(R.harc, 0.8) });
      if (kapi) {
        // Metindeki beyaz ve kırmızı mermer geçmeli basık kemer, üstünde kitabe yeri (yazısı bilinmediğinden bezemeli)
        const dw = 0.62, ky = 1.95, kh = 0.18; yanlar("hcahMermer", M, kapa(F), 0, -0.1, R.sove[1]); pano("hcahMermer", M, [[-aw, -0.4], [aw, -0.4], [aw, ay], ...N(aw, aH).reverse(), [-aw, ay]], -0.05, R.sove[0], undefined, [[[-dw, 0.02], [dw, 0.02], ...yayN(dw, kh, ky, 0, 18).reverse()]]); yanlar("hcahMermer", M, [[-dw, 0.02], ...yayN(dw, kh, ky, 0, 18), [dw, 0.02]], -0.05, -0.4, R.sove[1]);
        kemerTasB(M, dw, kh, ky); kutu("hcahDuz", M, 0, -0.4, 2 * dw + 0.4, 0.42, -0.4, 0.14, R.silme); for (const e of [-1, 1]) { pano("hcahAhsap", M, D4(e < 0 ? -dw : 0.006, e < 0 ? -0.006 : dw, 0.02, ky + kh), -0.32, [0.2, 0.12, 0.08]); for (const [h, b] of [[0.18, 0.62], [0.92, 0.86]]) kutu("hcahAhsap", M, e * dw * 0.5, h, dw * 0.66, b, -0.34, -0.29, [0.27, 0.165, 0.11]); }
        const q = D4(-0.62, 0.62, 2.62, 2.98); void q; const m = (u, h) => [(u + 0.5) * 0.46 + 0.02, (1 - (h - 2.3) / 0.3) * 0.1 + 0.52]; pano("hcahOy", M, D4(-0.42, 0.42, 2.24, 2.48), -0.03, R.alinlik[0], m); return;
      }
      pano("hcahMermer", M, F, -0.06, R.alinlik[k % 2]); yanlar("hcahDuz", M, N(aw, aH), 0, -0.07, kar(R.silme, 0.85)); altPen(S, TM, "hcah", M, { x: 0, w, a: 0.12, b: 1.84, sv: 0.2, c: R.sove, demir: R.demir, sik: 0.165, q: 0.015, k: 0.03, dis: -0.03, dip: -0.36, esik: 0.18 }); for (const e of [-1, 1]) kutu("hcahDuz", M, e * (w + 0.29), -0.1, 0.2, ay + 0.02, -0.2, -0.045, R.sove[2]); kutu("hcahMermer", M, 0, 1.98, 2 * aw, 0.13, -0.1, -0.04, R.sove[0]);
      mekikPen(T, "hcah", M, UP); kutu("hcahDuz", M, 0, UP.a - 0.07, 2 * UP.w + 0.12, 0.07, -0.2, 0.015, R.petek);
    } };
  }
  const kemerTasB = (M, w, h, y) => { const n = 9, f = (t, e) => [(w + e) * t, y + (h + 0.04 * e) * (1 - t * t) + e]; for (let i = 0; i < n; i++) { const a = -1 + (2 * i) / n, b = a + 2 / n, L = [f(a, 0), f(b, 0), f(b * 0.98, 0.24), f(a * 0.98, 0.24)]; pano("hcahMermer", M, L, -0.042, i % 2 ? [0.46, 0.13, 0.1] : [0.8, 0.77, 0.74]); } };
  function hazire() {
    const D = { tas: R.duvar, harc: kar(R.duvar[3], 0.86), har: R.har, kirik: 0.3, uc: 0.02 }, on = X.hat([SOL, B1], [KA, B1]), sg = X.hat([KA, B1], [SAG, -0.3]);
    hazDuvar(T, "hcah", on, [YOL - 0.3, HD], { ...D, esk: { ak: 0.4, nem: 0.36 } }); hazDuvar(T, "hcah", sg, [YOL - 0.3, HD + 0.02], D); hazDuvar(T, "hcah", X.hat([SAG, -0.3], [SAG, ARK]), [YOL - 0.3, HD], D); hazDuvar(T, "hcah", X.hat([SAG, ARK], [SOL, ARK]), [YOL - 0.3, HD], D); hazDuvar(T, "hcah", X.hat([SOL, ARK], [SOL, B1]), [YOL - 0.3, HD], D);
    toprak(S, o, "hcahBeton", () => SOL + 0.2, (b) => sagS(b) - 0.2, ARK + 0.1, B1 - 0.1, yk, R.toprak, [44, 34]);
    // Köşedeki küçük kırmızı levha: yazısı fotoğrafta okunmaz, yerine çizgi çerçeve
    { const L = on.l, q = D4(L - 0.32, L - 0.02, -1.06, -0.66); pano("hcahBoya", on, q, 0.03, R.kirmizi); yanlar("hcahBoya", on, kapa(q), 0.03, 0, R.kirmizi); profil(Y("Boya"), on, kapa(D4(L - 0.295, L - 0.045, -1.035, -0.685)), [[0, 0.031], [0.004, 0.033], [0.012, 0.031]], R.levha); }
    // Taşlar: yerleri fotoğraftaki sıraya göre; a, b, tür, en ya da yarıçap, boy, başlık, eğim
    const nz = AZ * derece, c = () => kar(sec(R.mezar), 0.94 + r() * 0.1), L = [
      ["s", -1.0, 5.69, 0.145, 1.36, "kubbe", 0.01], ["s", -0.69, 4.96, 0.145, 1.86, "duz", 0.01], ["s", 1.05, 5.69, 0.135, 1.85, "duz", 0], ["s", 1.95, 6.48, 0.16, 1.82, "fes", 0], ["s", -2.27, 5.7, 0.2, 0.84, "fes", 0], ["l", -1.86, 5.1, 0.43, 1.2, "sivri", 0.07], ["l", -2.72, 5.0, 0.66, 1.62, "omuz", 0], ["l", -3.68, 5.32, 0.42, 2.42, "tac", 0.03], ["s", -3.95, 4.3, 0.13, 1.0, "duz", 0], ["l", -4.6, 6.0, 0.52, 2.02, "omuz", 0.01], ["s", -4.6, 6.0, 0.21, 2.0, "fes", 0.01], ["l", -5.05, 5.1, 0.58, 2.95, "tac", 0], ["l", -5.25, 6.2, 0.4, 2.5, "sivri", -0.05], ["l", -6.4, 3.2, 0.42, 2.2, "tac", 0], ["l", -7.5, 5.6, 0.4, 1.4, "omuz", 0.04], ["s", -8.6, 6.8, 0.14, 1.3, "duz", 0], ["l", -9.8, 6.0, 0.42, 1.5, "yay", 0.03], ["s", -7.8, 3.4, 0.15, 1.5, "kavuk", 0.02], ["l", -9.0, 2.2, 0.4, 1.3, "sivri", 0], ["l", -6.6, 1.0, 0.38, 1.6, "omuz", 0.03], ["s", -10.4, -0.6, 0.15, 1.2, "kubbe", 0.02],
      ["l", 3.05, 4.9, 0.36, 2.2, "tac", 0], ["l", 4.0, 4.95, 0.44, 2.2, "tac", 0], ["s", 3.27, 8.11, 0.12, 0.7, "dugme", 0], ["l", 4.03, 7.15, 0.3, 0.92, "omuz", 0.02], ["l", 4.6, 6.2, 0.36, 1.7, "tac", 0.02], ["l", 5.1, 6.0, 0.35, 1.53, "tac", -0.08], ["l", 5.67, 5.9, 0.4, 1.38, "omuz", 0.02], ["s", 6.75, 4.5, 0.17, 1.56, "fes", 0], ["s", 5.12, 8.28, 0.12, 0.48, "kubbe", 0.03], ["s", 8.63, 4.06, 0.17, 1.38, "kubbe", 0], ["l", 9.2, 2.2, 0.36, 1.4, "omuz", 0.03], ["s", 9.0, 0.6, 0.14, 1.2, "duz", 0.02], ["l", 9.8, -1.2, 0.4, 1.5, "yay", 0]
    ]; for (const [t, a, b, w, H, u, eg] of L) { const p = P(a, b), y = g + yk(a, b), az = nz + (r() - 0.5) * 0.3, e = { eg, ey: (r() - 0.5) * 0.05, c: c() }; if (t === "s") Hz.sutun(p, y, az, { R: w, H, bas: u, cell: 0, inc: 0.06, dip: u === "duz", ...e }); else Hz.levha(p, y, az, { w, H, e: 0.11, uc: u, cell: r() < 0.5 ? 0 : 1, ...e }); }
    // Yatık lahit kapağı (pencerenin sağ önünde), sağda oymalı mermer lahit, iki açık mezar sandığı
    { const [a, b] = [1.35, 6.7], y = g + yk(a, b); S.kutu("hcahDuz", P(a, b), X.t, y - 0.15, 1.75, 0.62, 0.32, R.mezar[2], 0.8); S.kutu("hcahDuz", P(a, b), X.t, y + 0.17, 1.6, 0.42, 0.07, R.mezar[0], 0.9); }
    for (const [a, b, L2, w, H, dn] of [[3.45, 5.35, 2.4, 0.95, 0.56, 0.12], [5.3, 4.0, 1.7, 0.9, 0.62, 0.1], [7.9, 1.8, 1.5, 0.9, 0.98, 0.1]]) { const f = nz + dn, u = [-Math.cos(f), Math.sin(f)], p = P(a, b), y = g + yk(a, b); for (const [z, h, e, k] of [[-0.2, 0.32, 0.16, 0.85], [0.12, H - 0.22, 0, 1], [H - 0.1, 0.1, 0.12, 1.02]]) S.kutu("hcahMermer", p, u, y + z, L2 + e, w + e, h, kar(R.mermer[0], k), 0.85); const M = duzM(p, f, w / 2 + 0.004, y); for (let i = 0; i < 3; i++) { const q = -L2 / 2 + ((i + 0.5) * L2) / 3; pano("hcahOy", M, D4(q - L2 / 6 + 0.03, q + L2 / 6 - 0.03, 0.18, H - 0.13), 0, R.mermer[1], (x, h) => [0.52 + ((x - q) / (L2 / 3) + 0.5) * 0.46, 0.52 + ((h - 0.18) / (H - 0.31)) * 0.46]); } }
    // Moloz öbekleri
    for (const [x0, y0, n, q] of [[-0.7, 7.6, 90, 1.1], [-3.0, 8.5, 60, 1.0], [0.9, 8.0, 40, 0.9]]) for (let i = 0; i < (cep ? n / 3 : n); i++) { const f = r() * 6.28, d = q * Math.sqrt(r()), a = x0 + Math.cos(f) * d * 1.5, b = y0 + Math.sin(f) * d * 0.6, z = 0.05 + r() * 0.1; S.kutu("hcahDuz", P(a, b), [Math.cos(f), Math.sin(f)], g + yk(a, b) - 0.03 + r() * 0.16 * (1 - d / q), z * 1.2, z * 0.8, z * 0.6, kar(sec(r() < 0.08 ? R.kiremit : R.duvar), 0.75 + r() * 0.3), 0.8); }
    const yer1 = (z) => { const a = -8 + z() * 14, b = 5.2 + z() * 4.6; return a < sagS(b) - 0.35 && b < B1 - 0.35 ? [a, b, yk(a, b) - 0.02] : null; }, yer2 = (z) => { const a = SOL + 0.4 + z() * 24, b = ARK + 0.4 + z() * 15; return a < sagS(b) - 0.35 && b < B1 - 0.35 && Math.max(Math.abs(a), Math.abs(b), (Math.abs(a) + Math.abs(b)) * 0.7071) > 4.3 ? [a, b, yk(a, b) - 0.02] : null; };
    otlar(S, o, "hcah", 1500, yer1, R.ot, { boy: [0.07, 0.42], cicek: 0.16, cL: R.cicek }); otlar(S, o, "hcah", 900, yer1, R.kuru, { boy: [0.12, 0.45] }); otlar(S, o, "hcah", 1900, yer2, R.ot, { boy: [0.07, 0.34] }); for (const [a, b, q, h] of [[-3.7, 9.1, 0.55, 0.75], [-1.9, 7.6, 0.4, 0.7], [-5.9, 8.9, 0.5, 0.6], [2.2, 4.75, 0.25, 0.7]]) { calilik(S, "hcah", P(a, b), g + yk(a, b) - 0.05, { R: q, H: h, n: 900, L: R.ot, r, boy: 0.04, cicek: R.cicek, cN: 60 }); if (b > 7) otlar(S, o, "hcah", 40, (z) => [a + (z() - 0.5) * q * 2, b + (z() - 0.5) * q * 2, yk(a, b) + 0.1], R.ot, { boy: [0.3, 0.7], cicek: 0.9, cL: R.cicek }); }
  }
  function arka() {
    // Türbenin arkasındaki tek katlı, kiremit çatılı yapı (OpenStreetMap'teki sınır; fotoğrafta yalnız çatısı seçilir) ve önündeki yeşil örtülü tel çit
    const q = [-3.6, 11.3, -13.4, -6.2], H = 3.1; for (const M of X.yuzler(...q)) { pano("hcahSiva", M, D4(0, M.l, YOL - 0.2, YOL + H), 0, R.sivali[0]); for (let u = 1.6; u < M.l - 0.8; u += 2.7) { kutu("hcahBoya", M, u, YOL + 1.0, 1.1, 1.2, -0.06, 0.03, [0.72, 0.7, 0.66]); pano("hcahCam", M, D4(u - 0.46, u + 0.46, YOL + 1.08, YOL + 2.12), 0.034); } } kirmaCati(S, o, "hcah", [q[0] - 0.4, q[1] + 0.4, q[2] - 0.4, q[3] + 0.4], YOL + H, 1.25, [0.2, 7.4], -9.8, R.kiremit, { en: 0.3, boy: 0.5 });
    const cit = (p, z) => { const M = X.hat(p, z), n = Math.round(M.l / 2.2); for (let i = 0; i <= n; i++) cubuk(S, "hcahBoya", M((M.l * i) / n, YOL, 0), M((M.l * i) / n, 0.62, 0), 0.025, R.citle, 5); ag(Y("Boya"), (i, j) => M((M.l * i) / 24, -0.4 + j * 0.5, 0.03 * Math.sin(i * 1.9 + j)), 24, 2, (i, j) => kar(R.citle, 0.8 + 0.3 * Math.sin(i * 1.3 + j * 2) ** 2)); ag(Y("Boya"), (i, j) => M(M.l * (1 - i / 24), -0.4 + j * 0.5, 0.03 * Math.sin((24 - i) * 1.9 + j) - 0.004), 24, 2, () => R.citle); }; cit([SAG - 0.25, 0.2], [SAG - 0.25, ARK + 0.3]); cit([SAG - 0.3, ARK + 0.25], [5, ARK + 0.25]);
  }
  o.yap = () => {
    const bos = (x, y) => { const [a, b] = ab(x, y); return a > -17 && a < 17 && b > -15 && b < 22; }; aralikAc(S, o, bos); bosalt(S, o, [[-20, 20, -15, 25]]);
    sekizGovde(S, o, "hcah", R, { a: A, az0: AZ, dip: -0.7, Hs: 6.35, ak: 3.72, Hk: 7.47, kR: 2.85, kH: 2.24, kn: 20, boy: cep ? [0.32, 0.44] : [0.2, 0.36], en: cep ? [0.8, 1.6] : [0.55, 1.35], cik: 0.27, sil: 0.3, yuz, esk: { ak: 0.2, nem: 0.25, leke: 0.05 }, alem: [[0.22, -0.02], [0.14, 0.05], [0.004, 0.1]] });
    hazire(); arka();
  };
  return o;
}
