// LALA MUSTAFA PAŞA TÜRBESİ (Eyüp Sultan Camii, C kapısı önü): dört mermer sütun üstünde kemerli açık türbe, kurşun kaplı çatı, içinde mermer lahit ve kavuklu şahide; önünde iki kademeli mermer set.
// Dayanak: Commons'taki tek serbest fotoğraf. Ölçüler fotoğrafın kamera çözümünden; yön cami duvarına göre.
// Tahminler: yalnız camiye bakan yüz görünüyor, öteki üç yüz onun eşi sayıldı. Çatının üstü, haziredeki taşların dizilişi ve setin fotoğraf dışında kalan uçları yaklaşıktır. Caminin fotoğrafın iki kenarına giren revak sütunu ve lambaları çizilmedi. Karekod yerine sade levha kondu.
// Yerel eksen: a öne bakanın sağına (kuzeydoğu), b camiye doğru (güneydoğu), h üst set yüzünden yukarı; (0, 0) türbenin ortası.
import { yum } from "./bursa-ortak.js";
import { cubuk } from "./hudayi.js";
import { kar, PI, profil, yayN, yayF, kemerTas, aralikAc, levhaM } from "./cimcime-ortak.js";
import { ot } from "./uc-kumbetler-orgu.js";
import { orgu, silmeCok } from "./surici-orgu.js";
import { eksen, sahneO, bosalt, takimla } from "./sahabe-ortak.js";
import { D4 } from "./vezir-ortak.js";
import { hazireTas, tasYuz } from "./hazire-tas-ortak.js";
import { T_ } from "./bursevi-hayrani-doku.js";
import { renk } from "./yapi.js";
import { tuval } from "./dokular.js";
import { eskit } from "./bursa-ortak.js";
import { aMalzeme, pandantif, agacEkle, baklava, iz, mermerT } from "./bulut-a-ortak.js";

const R = { mermer: T_(["#9c9893", "#8c8986", "#a8a49d", "#817f7e", "#95918c"]), sutun: renk("#989a9b"), baslik: renk("#989693"), harc: renk("#83878b"), set: T_(["#969189", "#86827c", "#a29d95", "#8d8983"]), yer: T_(["#a2a2a2", "#929496", "#aeaeac", "#9a9b9c"]), bronz: renk("#3b2d22"), kursun: renk("#4b515a"), demir: renk("#18231f"), ic: renk("#4a4643"), icK: renk("#33343a"), kusak: renk("#5b5143"), lahit: T_(["#94989c", "#888c91", "#a0a3a6"]), sahide: T_(["#b9b5aa", "#a9a69c", "#c6c2b7", "#9b998f"]), toprak: renk("#7c7362"), ot: T_(["#6c7d42", "#83904f", "#56693a"]), levha: renk("#33261d") };
const SA = 1.235, SB = 1.27, A = SA + 0.175, B = SB + 0.175, YS = 2.09, W = 1.06, HK = 0.97, SV = 0.12, HD = 3.62, HO = 4.0, Z0 = -1.02, U = -0.41, B1 = 1.62, B2 = 1.95;

const oyT = (w, h, zemin, L, renkY, golge) => { const [c, x] = tuval(w, h); x.fillStyle = zemin; x.fillRect(0, 0, w, h); if (golge) { const [m] = [mermerT(1580)]; x.globalAlpha = 0.8; x.drawImage(m, 0, 0, w, h); x.globalAlpha = 1; eskit(c, x, 1581, 0.12); } x.textAlign = "center"; x.textBaseline = "middle"; for (const [s, y, q, a = 0] of L) { x.font = `600 ${q}px Georgia, "Times New Roman", serif`; if (golge) { x.fillStyle = "rgba(255,255,255,.55)"; x.fillText(s, w / 2 + 2, y + 2.5); } x.fillStyle = renkY; x.fillText(s, w / 2 + a, y); } return c; };

export function lalaMustafaPasa(S) {
  const X = eksen(S, [0, 0], 145, [14, 14], 1.08), { P, ab, W: V, g, hat, pol, t, n } = X, cep = !!S.cep;
  const kot = (a, b) => { const s = yum(-1.4, 0.7, b); return -0.1 * (1 - s) + (Z0 - 0.06) * s; };
  const o = sahneO(S, X, {
    yari: 2.6, tepe: 4.4, vakit: "ogle", icMalzeme: () => aMalzeme("lm", S.cep, 1580, () => ({ ...tasYuz("lm", S.cep), lmYazi: levhaM(oyT(1024, 300, "#b9bcbe", [["KIBRIS FATİHİ", 112, 56], ["LALA MUSTAFA PAŞA", 190, 56]], "#4a4d50", 1), S.cep, { roughness: 0.7 }), lmLevha: levhaM(oyT(1024, 190, "#33261d", [["EYÜP SULTAN CAMİİ C KAPISI", 62, 56], ["Eyüp Sultan Mosque C Gate", 136, 46]], "#d9cdb4"), S.cep) })), icKat: g + Z0,
    hedefKay: [0, 0], bakisAyar: { u: 1.85, e: 0.0, d: 9.4, dik: { s: 1.85, e: 0.03, d: 11.5 } }, yayDar: [0, 11], yama: { m: P(0, 1), y: 13 },
    yer: (x, y, h) => { const [a, b] = ab(x, y), d = Math.hypot(Math.max(0, Math.abs(a) - 8), Math.max(0, -9 - b, b - 9)), k = g + kot(a, b); return k + (h - k) * yum(0, 7, d); },
    serbest: (x, y) => { const [a, b] = ab(x, y); return b > B2 + 0.3 && b < 4.7 && a > -6 && a < 8 ? true : b <= B2 + 0.3 && b > -10 && Math.abs(a) < 9 ? false : undefined; },
    dolu: [pol([[-A, B], [A, B], [A, -B], [-A, -B]])], sil: (b) => Math.hypot(...b.m) < 3, alan: [["toprak", pol([[-8, 0.5], [9, 0.5], [9, -12], [-8, -12]])], ["mermerZ", pol([[-8, 9], [9, 9], [9, 1], [-8, 1]])]], agac: [], yuru: [...P(4.5, 3.6), ...P(-1.2, 3.8)]
  });
  o.ziyaret = () => [
    { yol: [V(7.4, 6.4, Z0 + 1.75), V(5.9, 5.0, Z0 + 1.65)], bak: V(0, 0.2, 1.5), ad: "Lala Mustafa Paşa Türbesi", yazi: "Eyüp Sultan Camii’nin C kapısı önündedir. Dört mermer sütun üstünde duran, yanları açık bir türbedir. Lala Mustafa Paşa, Kıbrıs’ın fethinde kara ordusunun serdarıydı. Fotoğrafta görünmeyen yan ve arka yüzler, ön yüzün eşi sayılarak yaklaşık çizildi." },
    { yol: [V(1.2, 4.5, Z0 + 1.62), V(-0.7, 4.45, Z0 + 1.6)], bak: V(0.05, B, 1.35), ad: "Mermer kemer", yazi: "Sütun başlıkları baklava biçiminde yontulmuştur. Geniş kemer damarlı gri mermerden örülüdür. Ortada yükselen bölümün ve köşelerin üstü kurşunla kaplıdır." },
    { yol: [V(-0.4, 3.9, Z0 + 1.65), V(0.25, 2.75, Z0 + 1.68)], bak: V(-0.1, 0, 0.72), ad: "Lahit ve şahide", yazi: "Şebekenin ardında iki basamaklı bir kaidenin üstünde mermer lahit durur. Baş ucunda kavuklu bir şahide vardır. Lala Mustafa Paşa, Sokoloviçi’de doğdu ve II. Selim’in lalası oldu. 1570-71’de Kıbrıs, 1578’de Gürcistan seferlerinde bulundu. Burada bir Fâtiha okunur." },
    { yol: [V(0.5, 2.7, Z0 + 1.6), V(0.35, 2.55, Z0 + 1.58)], bak: V(-0.15, -0.3, 3.1), ad: "Kubbenin içi", yazi: "Kareden kubbeye köşelerdeki üçgen kavislerle geçilir. Kubbe içi fotoğrafta karanlıkta kaldığı için sade bırakıldı. Paşa ömrünün son üç ayında sadrazamlık yaptı ve 7 Ağustos 1580’de vefat etti." }
  ];
  o.insan = () => [];
  takimla(S, "lm", o, R.mermer, R.harc, 1580); const { r, T_: T } = o, { Y, sec, pano, kutu, yanlar } = T, mr = "lmMermer", mc = (L = R.mermer) => kar(sec(L), 0.95 + r() * 0.08);
  const KY = [[-A, B], [A, B], [A, -B], [-A, -B]], yatay = (Yb, a0, a1, b0, b1, h, c, th = r() * 3) => Yb.dort(V(a0, b0, h), V(a1, b0, h), V(a1, b1, h), V(a0, b1, h), [a0 / 4 + th, b0 / 4, a1 / 4 + th, b0 / 4, a1 / 4 + th, b1 / 4, a0 / 4 + th, b1 / 4], c);
  // Mermer bloklar: sıra sıra, ince derzli
  const blok = (M, u0, u1, h0, h1, ek = {}) => orgu(Y("Mermer"), Y("Duz"), M, { u0, u1, h0, h1, boy: [0.4, 0.5], en: [0.7, 1.2], g: 0.0022, kose: 0.004, oyn: 0.0015, pah: 0.005, kal: [-0.002, 0.003], dip: -0.008, K: R.mermer, harc: R.harc, ara: 0.12, r, ince: !cep, ...ek });

  function ust() {
    KY.forEach((q, i) => {
      const M = hat(q, KY[(i + 1) % 4]), L = M.l, m = L / 2, w = i % 2 ? W * (SB / SA) : W, G = 0.3, H2 = HK + 0.44, w2 = w + G, f = yayF(w2, H2, YS, SV, 0), dl = { h0: YS - 0.1, h1: YS + H2, y: YS, w: (h) => { if (h <= YS) return [m - w2, m + w2]; let a = 0, b = w2; for (let k = 0; k < 18; k++) { const c = (a + b) / 2; f(c) > h ? (a = c) : (b = c); } return [m - a, m + a]; } }, I = yayN(w, HK, YS, SV, 36, m), D = yayN(w2, H2, YS, SV, 36, m), kal = A - W;
      blok(M, 0, L, YS, HD, { delik: [dl] }); pano("lmDuz", M, [[0, YS], ...D, [L, YS], [L, HD], [0, HD]], -0.012, R.mermer[1]);
      kemerTas(Y("Mermer"), M, I, D, 13, 0.004, () => mc(), { dd: 0.012, bos: 0.0018, derz: R.harc }); profil(Y("Mermer"), M, D, [[-0.03, 0.004, 0.8], [-0.02, 0.016], [0, 0.016, 1.03], [0.012, 0, 0.7]], R.mermer[0]);
      for (const e of [-1, 1]) kutu(mr, M, m + e * (w + G / 2), YS - 0.001, G, 0.02, -kal, 0.003, R.mermer[1]); yanlar(mr, M, I, 0.004, -kal, kar(R.mermer[1], 0.88)); { const N = (u, h, d = 0) => M(L - u, h, -kal - d); pano(mr, N, [[m - w - 0.02, YS], ...yayN(w, HK, YS, SV, 36, m), [m + w + 0.02, YS], [m + w + 0.02, YS + HK + 0.07], [m - w - 0.02, YS + HK + 0.07]], 0, kar(R.mermer[1], 0.7)); }
      if (i === 0) { for (const [q1, d1, c1] of [[0.05, 0.022, R.bronz], [0.032, 0.04, kar(R.bronz, 0.7)]]) { const n1 = 14, C = [m, YS + (HK + H2) / 2 + 0.02]; pano("lmBoya", M, Array.from({ length: n1 }, (_, k) => [C[0] + Math.cos((k / n1) * 2 * PI) * q1, C[1] + Math.sin((k / n1) * 2 * PI) * q1]), d1, c1); } }
      cubuk(S, "lmBoya", M(m - w, YS + 0.02, -kal / 2), M(m + w, YS + 0.02, -kal / 2), 0.021, R.demir, 8);
      iz(T, "lm", M, 0, L, 2.75, HD, { d: 0.02, kay: i * 1.9, k: 0.8, w: 5, delik: [[[m - 1.02, 2.752], ...D.filter(([, h]) => h > 2.8), [m + 1.02, 2.752]]] });
    });
    // İç kubbe
    pandantif(S, "lmKav", (x, y, h) => V(x, (y * SB) / SA, h), { q: W, yb: YS, H: HK, HK: 0.78, renk: (f, h) => kar(R.ic, 0.9 + 0.2 * Math.abs(Math.sin(f * 2))), renkK: (f, h) => (h < 1.12 ? R.kusak : h > 1.86 ? R.kusak : kar(R.icK, 0.95 + 0.15 * Math.sin(f * 16) ** 2)), adK: "lmKav" });
    // Köşelerin kurşunu ve ortadaki sekizgen
    const s = 0.61, k = 0.003;
    KY.forEach((q, i) => { const M = hat(q, KY[(i + 1) % 4]), L = M.l, e = L / 2 - s; for (const [x, w] of [[(e - 0.064) / 2, e + 0.064], [L - (e - 0.064) / 2, e + 0.064]]) { kutu("lmKursun", M, x, HD, w, 0.058, -0.1, 0.064, R.kursun); kutu("lmKursun", M, x, HD + 0.056, w - 0.02, 0.012, -0.1, 0.04, kar(R.kursun, 1.4)); } });
    for (const x of [-1, 1]) for (const y of [-1, 1]) { const D = [[x * s, y * B], [x * A, y * B], [x * A, y * s]], H = [0.13, 0.066, 0.13], Q = [D[0], D[1], D[2], D[2]].map((p, i) => V(...p, HD + H[Math.min(i, 2)])); Y("Kursun").dort(...(x * y > 0 ? Q.reverse() : Q), [0, 0, 0.2, 0, 0.2, 0.2, 0.2, 0.2], kar(R.kursun, 1.5)); }
    const O = [[-s, B + k], [s, B + k], [A + k, s], [A + k, -s], [s, -B - k], [-s, -B - k], [-A - k, -s], [-A - k, s]]; O.forEach((q, i) => { const M = hat(q, O[(i + 1) % 8]); blok(M, 0, M.l, HD - (i % 2 ? 0 : 0.0), HO, { en: [0.8, 1.3] }); });
    silmeCok(Y("Mermer"), pol(O), g, [[0, HO - 0.05, 0.8], [0.02, HO - 0.045], [0.03, HO]], R.mermer[0]); silmeCok(Y("Kursun"), pol(O), g, [[0.02, HO, 0.6], [0.075, HO + 0.005, 0.8], [0.078, HO + 0.055, 1], [0.04, HO + 0.08, 1.4]], R.kursun); S.torna("lmKursun", P(0, 0), [[1.38, g + HO + 0.07], [1.0, g + HO + 0.13], [0.5, g + HO + 0.17], [0.02, g + HO + 0.18]], 40, kar(R.kursun, 1.5), 6); Y("Kursun").duz(pol(O.map(([a, b]) => [a * 1.02, b * 1.02])), null, g + HO + 0.078, kar(R.kursun, 1.4), 4);
  }
  function sutunlar() {
    for (const x of [-1, 1]) for (const y of [-1, 1]) { const C = P(x * SA, y * SB), c = mc([R.sutun]); S.torna(mr, C, [[0.163, g + 0.06], [0.16, g + 0.3], [0.157, g + 0.9], [0.15, g + 1.64]], cep ? 20 : 36, c); S.torna("lmYaldiz", C, [[0.19, g - 0.02], [0.19, g + 0.02], [0.178, g + 0.03], [0.18, g + 0.045], [0.162, g + 0.06]], 32, R.bronz); S.torna("lmYaldiz", C, [[0.15, g + 1.645], [0.168, g + 1.652], [0.168, g + 1.665], [0.158, g + 1.672], [0.167, g + 1.68], [0.155, g + 1.7]], 32, R.bronz); baklava(S, mr, (a, b, h) => V(x * SA + a, y * SB + b, h), { r: 0.158, q: 0.19, h0: 1.695, h1: YS - 0.012, c: R.baslik }); S.kutu("lmKursun", C, t, g + YS - 0.014, 0.42, 0.42, 0.016, kar(R.kursun, 0.7), 1); }
  }
  // Kare gözlü demir şebeke
  function kafes(p, q, h0, h1, ara = 0.102) { const M = hat(p, q), L = M.l, n = Math.round(L / ara), m = Math.round((h1 - h0) / ara), z = 0.008; for (let i = 0; i <= n; i++) kutu("lmBoya", M, (i * L) / n, h0, i % n ? 0.0105 : 0.028, h1 - h0, -z, z, R.demir); for (let j = 0; j <= m; j++) kutu("lmBoya", M, L / 2, h0 + (j * (h1 - h0)) / m - 0.008, L, j % m ? 0.0105 : 0.026, -z - 0.005, z + 0.005, kar(R.demir, 1.15)); if (!cep) for (let i = 1; i < n; i++) for (let j = 1; j < m; j++) kutu("lmBoya", M, (i * L) / n, h0 + (j * (h1 - h0)) / m - 0.009, 0.018, 0.018, 0, 0.014, kar(R.demir, 1.25)); return M; }
  function sebekeler() {
    const HF = 1.52, i0 = 0.17; const M = kafes([-SA + i0, SB], [SA - i0, SB], 0.035, HF); kafes([SA, SB - i0], [SA, -SB + i0], 0.035, HF); kafes([-SA, -SB + i0], [-SA, SB - i0], 0.035, HF); kafes([SA - i0, -SB], [-SA + i0, -SB], 0.035, HF);
    kafes([SA + i0, SB], [4.6, SB], 0.035, HF); kafes([4.66, SB], [7.6, SB], 0.035, HF); kafes([-4.2, SB - 0.1], [-SA - i0, SB - 0.1], U + 0.03, 1.3); kafes([-7.2, SB - 0.1], [-4.26, SB - 0.1], U + 0.03, 1.3); for (const [a, h] of [[4.63, HF], [7.63, HF], [-4.23, 1.3], [-7.23, 1.3]]) S.kutu("lmBoya", P(a, a > 0 ? SB : SB - 0.1), t, g + (a > 0 ? 0 : U), 0.05, 0.05, h - (a > 0 ? 0 : U) + 0.03, R.demir, 1);
    const x = 1.6; kutu("lmBoya", M, x, 0.05, 0.6, 0.115, 0.02, 0.034, R.levha); pano("lmLevha", M, D4(x - 0.29, x + 0.29, 0.054, 0.161), 0.036, [1, 1, 1], (u, h) => [(u - x + 0.29) / 0.58, (h - 0.054) / 0.107]); kutu("lmDuz", M, 1.33, 0.84, 0.17, 0.25, 0.02, 0.03, renk("#d5d5d0")); kutu("lmBoya", M, 1.33, 0.865, 0.12, 0.2, 0.03, 0.032, renk("#8d9290"));
  }
  function setler() {
    const yuzT = (M, u0, u1, h0, h1, en) => blok(M, u0, u1, h0, h1, { boy: [0.9, 1], en, K: R.set });
    // Üst set, alt set: ön yüzleri büyük mermer levhalar, üstlerinde taşkın döşeme
    { const a0 = -1.62, a1 = 7.7, M = hat([a0, B1], [a1, B1]), Q = hat([a0, SB - 0.4], [a0, B1]); yuzT(M, 0, M.l, U - 0.02, -0.05, [0.9, 1.6]); yuzT(Q, 0, Q.l, U - 0.6, -0.05, [0.9, 1.6]); for (let a = a0; a < a1 - 0.1;) { const w = Math.min(a1 - a, 0.9 + r() * 0.7); S.kutu(mr, P(a + w / 2, (B1 + 0.02 + 0.95) / 2), t, g - 0.05, w - 0.004, B1 + 0.02 - 0.95, 0.05, mc(R.set), 1); a += w; } }
    { const a0 = -1.78, a1 = 7.7, M = hat([a0, B2], [a1, B2]), Q = hat([a0, B1 - 0.6], [a0, B2]); yuzT(M, 0, M.l, Z0 - 0.05, U - 0.07, [0.45, 0.95]); yuzT(Q, 0, Q.l, Z0 - 0.05, U - 0.07, [0.6, 1.2]); for (let a = a0 - 0.05; a < a1 - 0.1;) { const w = Math.min(a1 - a, 0.55 + r() * 0.75); S.kutu(mr, P(a + w / 2, (B2 + 0.06 + 1.4) / 2), t, g + U - 0.07, w - 0.004, B2 + 0.06 - 1.4, 0.07, mc(R.set), 1); a += w; } iz(T, "lm", M, 0, M.l, Z0, U - 0.08, { ad: "Nem", d: 0.008, k: 1 }); }
    // Solda alçalan set ve basamak
    { const M = hat([-7.4, B1 - 0.1], [-1.78, B1 - 0.1]); yuzT(M, 0, M.l, Z0 - 0.05, U - 0.04, [0.8, 1.5]); for (let a = -7.4; a < -1.8;) { const w = Math.min(-1.78 - a, 0.8 + r() * 0.7); S.kutu(mr, P(a + w / 2, (B1 - 0.07 + 0.8) / 2), t, g + U - 0.04, w - 0.004, B1 - 0.07 - 0.8, 0.07, mc(R.set), 1); a += w; } S.kutu(mr, P(-2.25, 1.86), t, g + Z0 - 0.1, 0.86, 0.66, 0.36, mc(R.set), 1); }
    // Döşeme: önde büyük mermer levhalar
    for (let b = 1.4; b < 5.0; b += 0.62) for (let a = -7.4 + r() * 0.5; a < 7.7;) { const w = Math.min(7.75 - a, 0.9 + r() * 0.9); if (w > 0.1) { S.kutu(mr, P(a + w / 2, b + 0.31), t, g + Z0 - 0.2, w - 0.008, 0.612, 0.2 + r() * 0.003, mc(R.yer), 1); } a += w; } yatay(Y("Beton"), -7.6, 7.9, 1, 5.05, Z0 - 0.02, kar(R.harc, 0.7), 0);
    for (let a = -1.4; a < 1.3; a += 0.56) for (let b = -1.42; b < 1.1; b += 0.6) S.kutu(mr, P(a + 0.28, b + 0.3), t, g - 0.12, 0.552, 0.592, 0.09, mc(R.yer), 1);
  }
  function lahit() {
    const Kt = (a, b, w, d, h0, h1, c, ad = mr) => S.kutu(ad, P(a, b), t, g + h0, w, d, h1 - h0, c, 1), c = R.lahit; Kt(0.05, 0, 2.02, 1.1, -0.05, 0.13, mc(c)); Kt(0.05, 0, 1.84, 0.92, 0.13, 0.28, mc(c)); Kt(0.05, 0, 1.68, 0.72, 0.28, 0.34, mc(c)); Kt(0.05, 0, 1.6, 0.64, 0.34, 0.82, kar(c[1], 0.98)); Kt(0.05, 0, 1.7, 0.74, 0.82, 0.88, mc(c)); Kt(0.05, 0, 1.6, 0.62, 0.88, 0.92, mc(c));
    for (const [q, w] of [[[[-0.75, 0.32], [0.85, 0.32]], 1.6], [[[0.85, -0.32], [-0.75, -0.32]], 1.6]]) { const M = hat(...q); for (const [x, h, a, b] of [[w / 2, 0.36, w - 0.06, 0.035], [w / 2, 0.765, w - 0.06, 0.035], [0.048, 0.36, 0.035, 0.44], [w - 0.048, 0.36, 0.035, 0.44]]) kutu(mr, M, x, h, a, b, 0, 0.018, c[2]); if (q[0][0] < 0) pano("lmYazi", M, D4(0.075, w - 0.075, 0.4, 0.76), 0.006, [1, 1, 1], (u, h) => [(u - 0.075) / (w - 0.15), (h - 0.4) / 0.36]); }
    const H = hazireTas(S, "lm", T, r), az = Math.atan2(-t[0], -t[1]) + PI; H.sutun(P(-0.66, 0), g + 0.9, az, { R: 0.105, H: 0.42, bas: "kavuk", cell: 0, c: R.sahide[0], eg: 0, ey: 0 }); H.sutun(P(0.78, 0), g + 0.9, az, { R: 0.09, H: 0.5, bas: "kubbe", cell: 1, c: R.sahide[1], eg: 0, ey: 0 }); return H;
  }
  function hazire(H) {
    const on = Math.atan2(n[0], n[1]), za = -0.06; Y("Beton").duz(pol([[-7.6, 1], [7.8, 1], [7.8, -8.5], [-7.6, -8.5]]), null, g + za, R.toprak, 4);
    const K = (a, b, w, d, h0, h1, c) => S.kutu("lmDuz", P(a, b), t, g + h0, w, d, h1 - h0, c, 0.9);
    // Soldaki yüksek kaideli mezar
    { const a = -3.1, b = -1.0, c = R.sahide; K(a, b, 1.5, 2.3, -0.2, 0.2, kar(c[1], 0.95)); K(a, b, 1.3, 2.1, 0.2, 0.32, c[0]); K(a, b, 1.1, 1.86, 0.32, 0.9, kar(c[1], 0.92)); K(a, b, 1.26, 2.02, 0.9, 0.99, c[2]); K(a, b, 1.1, 1.84, 0.99, 1.06, c[0]); const M = hat([a - 0.55, b + 0.93], [a + 0.55, b + 0.93]); pano("lmOy", M, D4(0.06, 1.04, 0.37, 0.86), 0.01, c[2], (u, h) => [0.52 + (u / 1.1) * 0.46, 0.55 + ((h - 0.37) / 0.49) * 0.4]); H.levha(P(a, b + 0.78), g + 1.06, on, { w: 0.42, H: 1.15, uc: "tac", cell: 1, c: c[2], eg: 0, ey: 0 }); H.sutun(P(a, b - 0.78), g + 1.06, on, { R: 0.12, H: 1.1, bas: "kavuk", cell: 0, c: c[0], eg: 0, ey: 0 }); }
    const uc = ["omuz", "tac", "sivri", "yay"], bs = ["kavuk", "kubbe", "fes", "kavuk", "duz"], sr = [[-1.0, -2.5], [0.1, -2.6], [1.2, -2.5], [2.5, -1.6], [3.7, -0.7], [5.0, -1.3], [6.4, -0.6], [-5.0, -0.4], [-6.4, -1.2], [-5.6, -3.4], [-4.0, -3.9], [-2.2, -4.1], [-0.7, -4.4], [0.9, -4.3], [2.4, -4.0], [4.0, -3.5], [5.8, -3.6], [-6.2, -5.8], [-4.4, -6.3], [-2.6, -6.2], [-0.9, -6.6], [0.8, -6.3], [2.6, -6.4], [4.3, -5.9], [6.3, -6.2]];
    sr.forEach(([a, b], i) => { const c = kar(sec(R.sahide), 0.92 + r() * 0.12), y = g + za, L = 1.5 + r() * 0.4, q = [a + (r() - 0.5) * 0.3, b]; K(q[0], q[1] - L / 2, 0.8, L, -0.3, 0.1 + r() * 0.25, kar(c, 0.9)); K(q[0], q[1] - L / 2, 0.5, L - 0.3, 0.1, 0.37, kar(R.toprak, 0.9)); const yk = 1.0 + r() * 0.7; (i % 3 ? H.sutun(P(q[0], q[1] - L + 0.05), y + 0.2, on + (r() - 0.5) * 0.2, { R: 0.12 + r() * 0.03, H: yk, bas: bs[i % 5], cell: i % 2, c }) : H.levha(P(q[0], q[1] - L + 0.05), y + 0.2, on, { w: 0.42, H: yk + 0.2, uc: uc[i % 4], cell: i % 2, c })); H.levha(P(q[0], q[1] - 0.05), y + 0.2, on, { w: 0.34, H: 0.7 + r() * 0.5, uc: uc[(i + 1) % 4], cell: 1, c }); });
    for (let i = 0; i < (cep ? 150 : 700); i++) { const a = (r() - 0.5) * 15, b = 0.8 - r() * 9; if (Math.abs(a) < 1.5 && b > -1.6) continue; ot(Y("Ot"), V(a, b, za), 0.05 + r() ** 2 * 0.2, r, R.ot, 4); }
  }
  o.yap = () => {
    const bos = (x, y) => { const [a, b] = ab(x, y); return Math.abs(a) < 9 && b > -9 && b < 9; }; aralikAc(S, o, bos); bosalt(S, o, [[-9, 9, -9, 9]]); agacEkle(S, [["cinar", ...P(-6, -11.5), 1.05, "ihlamur"], ["cinar", ...P(1.5, -14), 1.15, "ihlamur"], ["servi", ...P(5.2, -10), 0.95], ["cinar", ...P(9.5, -12), 0.95, "ihlamur"], ["servi", ...P(-11, -7), 1.0]]);
    ust(); sutunlar(); sebekeler(); setler(); hazire(lahit());
  };
  return o;
}
