// AYAS MEHMED PAŞA TÜRBESİ (Eyüp Sultan Camii'nin yanı): dört mermer sütun üstünde kesme taş kemerli açık türbe; önünde moloz taşlı, kemerli pencereli hazire duvarı.
// Dayanak: Commons'taki tek serbest fotoğraf (Karakalem, sokaktan). Ölçüler fotoğrafın kamera çözümünden: pencere 1,47 m, kemer tepesi 3,52 m, saçak 3,3 m; türbenin saçağı 5,6 m, orta bölümü 5,95 m (sokaktan).
// Tahminler: duvarın yönü (kuzeydoğu) kabrin kıbleye göre duruşundan ve arkadaki güneşli duvardan çıkarıldı; türbenin görünmeyen yüzleri, kurşun kubbenin dışı, sandukanın gövdesi, duvarın uçları ve haziredeki taşlar yaklaşıktır.
// Yerel eksen: a öne bakanın sağına (kuzeybatı), b sokağa doğru (kuzeydoğu), h sokaktan yukarı; (0, 0) türbenin ortası.
import { yum } from "./bursa-ortak.js";
import { cubuk } from "./hudayi.js";
import { kar, PI, profil, yayN, yayF, kemerTas, aralikAc } from "./cimcime-ortak.js";
import { ag, ot } from "./uc-kumbetler-orgu.js";
import { orgu, silmeCok, kubbe, eskime, dik, kemB } from "./surici-orgu.js";
import { eksen, sahneO, bosalt, takimla } from "./sahabe-ortak.js";
import { D4 } from "./vezir-ortak.js";
import { hazireTas, tasYuz } from "./hazire-tas-ortak.js";
import { T_ } from "./bursevi-hayrani-doku.js";
import { renk } from "./yapi.js";
import { aMalzeme, pandantif, agacEkle, baklava, iz, siraOrgu, yildizKafes, gurCali } from "./bulut-a-ortak.js";
import { parkeB, kabartM, plan } from "./bulut-b-ortak.js";
import { cevre30, YES } from "./cevre30.js";

const R = {
  tas: T_(["#b2ada2", "#aaa59a", "#bab5a9", "#ada89b"]), harc: renk("#8b867c"), silme: renk("#a39f95"), ic: T_(["#a8987f", "#9f8f77", "#b0a088"]), kav: renk("#a08a72"),
  moloz: T_(["#b3afa5", "#9d9a93", "#bdb9ad", "#a8a499", "#8f8d87", "#b2a999", "#a4a9ab"]), kirmizi: renk("#74594f"), siva: renk("#735045"), tugla: T_(["#8a6052", "#7e5546", "#93695c", "#85594c"]),
  dip: T_(["#99958c", "#918d85", "#a19d94", "#959086"]), dipHarc: renk("#837e76"), serit: T_(["#8e98a1", "#9aa3aa"]), sove: T_(["#a5a7a5", "#9b9d9b"]), denizlik: renk("#a2a6a7"), beyaz: renk("#c4c7c8"), kiremit: T_(["#875548", "#784a3f", "#91604f", "#6f463d", "#8a6153"]),
  demir: renk("#38504d"), gergi: renk("#2b2a29"), mermer: T_(["#aaa9a4", "#9f9f9b", "#b4b2ac"]), sutun: renk("#a3a3a0"), kursun: renk("#646a70"), koyu: renk("#4a4641"), toprak: renk("#6f6552"), ot: T_(["#66753c", "#7a8748", "#556531", "#8a8a55"]), yaprak: T_(["#4c6330", "#5c7338", "#3f5529"]), sokak: renk("#b9b5ae"), sahide: T_(["#b3aea1", "#a29d91", "#beb9ad", "#96928a"])
};
// Türbe
const A = 1.9, SA = 1.62, W = 1.34, Z = 1.3, YS = 3.3, HK = 1.2, SV = 0.16, HD = 5.28, HC = 5.58, HO = 5.95, s0 = 0.8;
// Duvar: ön yüz, kalınlık, uçlar; pencere: yarı en, denizlik üstü, üzengi, kemer; tuğla kuşak, sıva altı, saçak
const BW = 3.75, KD = 0.58, L0 = -6.9, L1 = 7.2, HZ = 1.14, PW = 0.735, P0 = 1.34, PY = 2.74, PK = 0.78, TG = 0.25, SD = 2.95, SC = 3.28, GW = 1.27, GH = 4.12;

export function ayasMehmedPasa(S) {
  const X = eksen(S, [0, 0], 61, [13, 13], 0.08), { P, ab, W: V, g, hat, pol, Q, t } = X, cep = !!S.cep;
  const o = sahneO(S, X, {
    yari: 4.2, tepe: 6.6, vakit: "ogle", icMalzeme: () => aMalzeme("ay", S.cep, 1539, () => ({ ...tasYuz("ay", S.cep), aySokak: kabartM(parkeB(1541, { sira: 18 }), S.cep) })), icKat: g + Z,
    hedefKay: [X.n[0] * 1.6, X.n[1] * 1.6], bakisAyar: { u: -0.36, e: 0.06, d: 9.9, dik: { s: -0.3, e: 0.05, d: 10.4 } }, yayDar: [-5, 3], yama: { m: P(0, 1), y: 15 }, // yayDar: sahne.js bu sayıları 5 derecelik adım olarak okuyor (25 derece sağa, 15 derece sola)
    yer: (x, y, h) => { const [a, b] = ab(x, y), d = Math.hypot(Math.max(0, Math.abs(a) - 9), Math.max(0, -5 - b, b - 14)), k = g - 0.12 + (HZ - 0.02) * (1 - yum(1.9, 3.3, b)); return k + (h - k) * yum(0, 8, d); },
    serbest: (x, y) => { const [a, b] = ab(x, y); if (b > BW + 0.3 && b < 13) return a > -6 && a < 9 ? true : undefined; if (b < -2.6 || Math.abs(a) > 7) return undefined; return Math.max(Math.abs(a), Math.abs(b)) > 2.2 && b < BW - KD - 0.25; },
    dolu: [pol([[-A, A], [A, A], [A, -A], [-A, -A]]), Q(L0, L1, BW - KD, BW), Q(L1 - KD, L1, -6, BW)], sil: (b) => Math.hypot(...b.m) < 4, alan: [["toprak", Q(-7, 7.4, -7, BW - 0.3)], ["tasZ", Q(-7, 9, BW, 14)]], agac: [], yuru: [...P(3, 9), ...P(-0.4, 7.6)]
  });
  o.ziyaret = () => [
    { yol: [V(1.6, 9.4, 1.75), V(-0.4, 7.7, 1.65)], bak: V(0.05, BW, 2.75), ad: "Sokak penceresi", yazi: "Eyüp’te, hazire duvarının kemerli büyük penceresinden türbe görünür. Duvar moloz taşla, kırmızı harçla örülmüştür; pencerenin kemeri tuğla, denizliği mermerdir. Duvarın baktığı yön ve iki ucu fotoğraftan kesin anlaşılmadığı için yaklaşık yerleştirildi." },
    { yol: [V(2.6, 9.6, 1.75), V(4.4, 11.2, 1.75)], bak: V(0.1, 0, 4.1), ad: "Ayas Mehmed Paşa Türbesi", yazi: "Dört mermer sütun, kesme taş kemerleri ve ortadaki kubbeyi taşır. Ayas Mehmed Paşa, Kanûnî devrinin sadrazamıdır; 13 Temmuz 1539’da vebadan vefat etti. Fotoğrafta yalnız sokağa bakan yüzün üst köşesi ve kemerler görünür; öteki yüzler ve kubbenin dışı tahminle çizildi." },
    { yol: [V(0.5, 6.6, 1.75), V(0.1, BW + 1.25, 1.76)], bak: V(-0.05, -0.45, 2.66), ad: "Mermer sanduka", yazi: "Pencerenin parmaklığı arasından, kubbenin altındaki yüksek mermer sandukanın başucu görünür. Baş taşı mihrap biçiminde işlenmiştir. Taşlardaki yazı fotoğraftan okunamadığı için yerine sade dal bezemesi kondu; sandukanın gövdesi de yaklaşıktır. Burada bir Fâtiha okunur." }
  ];
  o.insan = () => [];
  takimla(S, "ay", o, R.tas, R.harc, 1539); const { r, T_: T } = o, { Y, sec, pano, kutu, yanlar } = T, mr = "ayMermer", uv0 = [0, 0, 0.05, 0, 0.05, 0.05, 0, 0.05];

  /* ---------- Türbe ---------- */
  const KY = [[-A, A], [A, A], [A, -A], [-A, -A]], SIRA = [YS, 3.55, 3.8, 4.06, 4.3, 4.55, 4.8, 5.04, HD], ko = { K: R.tas, harc: R.harc, en: [0.42, 0.85], ara: 0.07 };
  function ust() {
    KY.forEach((q, i) => {
      const M = hat(q, KY[(i + 1) % 4]), L = M.l, m = L / 2, G = 0.3, w2 = W + G, H2 = HK + G + 0.02, kal = A - W, I = yayN(W, HK, YS, SV, 40, m), D = yayN(w2, H2, YS, SV, 40, m), f = yayF(w2, H2, 0, SV, 0), ton = eskime(r, { H: HD, ak: 0.4, nem: 0, leke: 0.09, akH: 1 });
      siraOrgu(T, M, 0, L, SIRA, { ...ko, ton, delik: [kemB(m, w2, YS - 0.1, YS, H2, f)] }); pano("ayDuz", M, [[0, YS], ...D, [L, YS], [L, HD], [0, HD]], -0.012, kar(R.tas[1], 0.9));
      kemerTas(Y("Tas"), M, I, D, 17, 0.006, () => kar(sec(R.tas), 0.94 + r() * 0.1), { dd: 0.012, bos: 0.002, derz: kar(R.harc, 0.85) }); profil(Y("Duz"), M, D, [[-0.03, 0.004, 0.8], [-0.02, 0.02], [0.012, 0.02, 1.03], [0.024, 0, 0.7]], R.silme);
      yanlar("ayTas", M, I, 0.006, -kal, R.ic[0]); const N = (u, h, d = 0) => M(L - u, h, -kal - d); pano("ayKav", N, [[m - W - 0.02, YS], ...yayN(W, HK, YS, SV, 40, m), [m + W + 0.02, YS], [m + W + 0.02, YS + HK + 0.06], [m - W - 0.02, YS + HK + 0.06]], 0, kar(R.kav, 0.9));
      for (const e of [-1, 1]) kutu("ayDuz", M, m + e * (W + kal / 2), YS - 0.002, kal, 0.02, -kal, 0.004, R.silme);
      cubuk(S, "ayBoya", M(m - W, YS + 0.05, -kal / 2), M(m + W, YS + 0.05, -kal / 2), 0.02, R.gergi, 8);
      iz(T, "ay", M, 0, L, 4.25, HD, { d: 0.022, kay: i * 1.7, k: 1, w: 5, delik: [[[m - 1.1, 4.252], ...D.filter(([, h]) => h > 4.32), [m + 1.1, 4.252]]] });
    });
    pandantif(S, "ayKav", V, { q: W, yb: YS, H: HK, HK: 1.0, adK: "aySiva", renk: (f, h) => kar(R.kav, 0.94 + 0.08 * Math.sin(f * 4)), renkK: (f, h) => kar(R.kav, h < 1.1 ? 0.78 : 1.04) });
    // Köşelerde kararmış kalın saçak, ortada yükselen sekizgen
    const KS = [[0, HD, 0.5], [0.022, HD + 0.012, 0.4], [0.026, HD + 0.055, 0.34], [0.05, HD + 0.085, 0.26], [0.055, HD + 0.11, 0.5], [0.055, HD + 0.2, 0.44], [0.085, HD + 0.235, 0.2], [0.09, HC - 0.012, 0.16], [0.07, HC, 0.3]], Wd = (a, h, b) => V(a, b, h), c0 = kar(R.silme, 0.9);
    for (const [x, y] of [[1, 1], [1, -1], [-1, -1], [-1, 1]]) { const K = x * y > 0 ? [[x * s0, y * A], [x * A, y * A], [x * A, y * s0]] : [[x * A, y * s0], [x * A, y * A], [x * s0, y * A]]; plan(Y("Duz"), Wd, K, KS, c0); for (const [p, d] of [[[x * s0, y * A], [0, y]], [[x * A, y * s0], [x, 0]]]) pano("ayDuz", (u, h) => V(p[0] + d[0] * u, p[1] + d[1] * u, h), [[-0.05, HD], ...KS.map(([u, h]) => [u, h]), [-0.05, HC]], 0, kar(c0, 0.5));
      Y("Kursun").dort(V(x * s0, y * (A + 0.075), HC), V(x * (A + 0.075), y * (A + 0.075), HC - 0.01), V(x * (A + 0.075), y * s0, HC), V(x * s0 * 0.98, y * s0 * 0.98 + y * 0.5, HC + 0.03), [0, 0, 0.2, 0, 0.2, 0.2, 0, 0.2], kar(R.kursun, 0.9)); }
    const k = 0.004, O = [[-s0, A + k], [s0, A + k], [A + k, s0], [A + k, -s0], [s0, -A - k], [-s0, -A - k], [-A - k, -s0], [-A - k, s0]]; O.forEach((q, i) => { const M = hat(q, O[(i + 1) % 8]); siraOrgu(T, M, 0, M.l, [HD, 5.53, 5.78], { ...ko, en: [0.5, 0.95] }); iz(T, "ay", M, 0, M.l, HD, 5.8, { d: 0.012, kay: i, k: 1 }); });
    silmeCok(Y("Duz"), pol(O), g, [[0, 5.775, 0.7], [0.018, 5.785, 0.95], [0.018, 5.815, 0.9], [0.03, 5.825, 0.62], [0.036, 5.86, 0.95], [0.05, 5.87, 0.6], [0.06, 5.905, 0.8]], R.silme); silmeCok(Y("Kursun"), pol(O), g, [[0.05, 5.905, 0.4], [0.095, 5.91, 0.42], [0.098, HO, 0.5], [0.03, HO + 0.02, 1.1]], R.kursun); Y("Kursun").duz(pol(O.map(([a, b]) => [a * 1.02, b * 1.02])), null, g + HO + 0.018, R.kursun, 4);
    S.torna("ayKursun", P(0, 0), [[1.62, g + HO + 0.01], [1.56, g + HO + 0.06], [1.5, g + HO + 0.1]], cep ? 32 : 60, kar(R.kursun, 0.85), 6); kubbe(S, "ayKursun", P(0, 0), g + HO + 0.08, 1.48, 0.62, 16, R.kursun);
  }
  function sutunlar() { for (const x of [-1, 1]) for (const y of [-1, 1]) { const C = P(x * SA, y * SA), c = kar(R.sutun, 0.96 + r() * 0.08), z = g + Z; S.torna(mr, C, [[0.21, z - 0.02], [0.21, z + 0.05], [0.19, z + 0.07], [0.195, z + 0.1], [0.172, z + 0.13], [0.17, z + 0.7], [0.158, g + 2.93]], cep ? 20 : 36, c); S.torna(mr, C, [[0.158, g + 2.925], [0.18, g + 2.935], [0.18, g + 2.955], [0.162, g + 2.97]], 28, kar(c, 0.8)); baklava(S, mr, (a, b, h) => V(x * SA + a, y * SA + b, h), { r: 0.166, q: 0.265, h0: 2.96, h1: YS, c: R.mermer[1] }); } }
  // Oyma mermer korkuluk: altıgen ve altı köşeli yıldız gözler
  function korkuluk(p, q) {
    const M = hat(p, q), L = M.l, T2 = { ...T, pano: (ad, ...z) => (ad ? pano(ad, ...z) : 0) }, a0 = Z + 0.13, a1 = 2.1, n = 3, c = R.mermer; kutu(mr, M, L / 2, Z, L, 0.13, -0.08, 0.08, c[1]); profil(Y("Mermer"), M, [[0, a1], [L, a1]], [[0, 0.05, 0.7], [0.03, 0.06], [0.05, 0.085, 0.8], [0.1, 0.1, 1], [0.14, 0.1, 1], [0.15, 0.08, 1.05]].map(([h, d, k]) => [h, d, k]), c[2]); kutu(mr, M, L / 2, a1, L, 0.148, -0.09, 0.085, c[2]);
    for (let i = 0; i <= n; i++) kutu(mr, M, (i * L) / n + (i ? (i === n ? -0.05 : 0) : 0.05), a0, 0.1, a1 - a0, -0.06, 0.06, c[0]);
    for (let i = 0; i < n; i++) { const u0 = (i * L) / n + 0.05, u1 = ((i + 1) * L) / n - 0.05, m = (u0 + u1) / 2; for (const e of [1, -1]) { const K = e > 0 ? M : (u, h, d = 0) => M(2 * m - u, h, -d), IC = D4(u0 + 0.05, u1 - 0.05, a0 + 0.03, a1 - 0.03); if (e < 0 && cep) { continue; } yildizKafes(T2, mr, "", K, D4(u0, u1, a0, a1), IC, { p: 0.2, o: [m, (a0 + a1) / 2], d: 0.035, kal: 0.07, c: kar(c[1], 0.98) }); } }
  }
  function tas(b, w, H, z0) { // mihrap biçimli taş: iki yüzünde kemerli niş, içinde dal
    const x = w / 2, e = 0.075, c = R.mermer[2], KN = [[x * 0.94, z0], [x, H - x], ...Array.from({ length: 13 }, (_, i) => { const f = (i / 12) * PI; return [x * Math.cos(f), H - x + x * Math.sin(f)]; }).slice(1), [-x * 0.94, z0]], q = x - 0.055, h1 = H - x * 1.05, h0 = z0 + 0.42, NS = [[-q, h0], [q, h0], ...yayN(q, q * 1.35, h1 - q * 0.45, 0.3, 14).reverse()], Hz = hazireTas(S, "ay", T, r), uvF = Hz.uvG(1, q, h0, h1 + q);
    for (const s of [1, -1]) { const M = (u, h, d = 0) => V(s * u, b + s * (e + d), h); pano(mr, M, KN, 0, c, undefined, [NS]); pano("ayOy", M, NS, -0.022, [c[0] * 0.95, c[1] * 1.01, c[2] * 1.1], uvF); yanlar(mr, M, [...NS, NS[0]], 0, -0.022, kar(c, 0.7)); profil(Y("Mermer"), M, [...NS, NS[0]].reverse(), [[0.004, 0, 0.8], [0.01, 0.01, 1.05], [0.024, 0.01, 1.05], [0.03, 0, 0.7]], c); }
    yanlar(mr, (u, h, d = 0) => V(u, b + d, h), KN, e, -e, kar(c, 0.88));
  }
  function sanduka() {
    const K = (w, l, h0, h1, c, e = 0) => S.kutu(mr, P(0, e), t, g + h0, w, l, h1 - h0, c, 0.88), c = R.mermer; K(1.22, 2.62, Z - 0.01, 1.44, c[1]); K(1.06, 2.44, 1.44, 1.56, c[0]); K(0.84, 2.2, 1.56, 2.2, c[2]); K(0.92, 2.28, 2.2, 2.25, c[1]); K(0.98, 2.34, 2.25, 2.33, c[2]); K(0.8, 2.16, 2.33, 2.38, c[0]);
    for (const [p, q, n] of [[[0.42, 1.1], [0.42, -1.1], 3], [[-0.42, -1.1], [-0.42, 1.1], 3], [[-0.42, 1.1], [0.42, 1.1], 1], [[0.42, -1.1], [-0.42, -1.1], 1]]) { const M = hat(p, q), w = M.l / n; for (let i = 0; i < n; i++) { const a = i * w + 0.06, b = (i + 1) * w - 0.06; profil(Y("Mermer"), M, [[a, 1.63], [a, 2.13], [b, 2.13], [b, 1.63], [a, 1.63]], [[0, 0, 0.8], [-0.008, 0.014], [-0.026, 0.014, 1.04], [-0.034, 0, 0.7]], c[2]); } }
    tas(-0.95, 0.42, 3.75, 2.36); tas(0.95, 0.34, 3.3, 2.36);
  }
  function kaide() {
    const q = A + 0.14, c = R.mermer; for (let i = 0; i < 4; i++) { const p = [[-q, q], [q, q], [q, -q], [-q, -q]], M = hat(p[i], p[(i + 1) % 4]); orgu(Y("Mermer"), Y("Duz"), M, { u0: 0, u1: M.l, h0: HZ - 0.3, h1: Z, boy: [0.5, 0.6], en: [0.7, 1.2], g: 0.003, kose: 0.01, oyn: 0.003, K: R.tas, harc: R.harc, r, ince: !cep }); }
    const n = 6, w = (2 * q) / n; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) S.kutu(mr, P(-q + (i + 0.5) * w, -q + (j + 0.5) * w), t, g + Z - 0.06, w - 0.006, w - 0.006, 0.06 + r() * 0.002, kar(sec(c), 0.92 + r() * 0.1), 0.8);
    const e = SA - 0.17; korkuluk([-e, SA], [e, SA]); korkuluk([SA, e], [SA, -e]); korkuluk([-SA, -e], [-SA, e]);
  }

  /* ---------- Hazire duvarı ---------- */
  const M0 = (a, h, d = 0) => V(a, BW + d, h), gen = (s) => 0.02 + 0.15 * s ** 2.1, hr = Array.from({ length: 9 }, () => r() * 7), lekeS = (a, h) => 0.93 + 0.17 * Math.sin(a * 2.1 + hr[0]) * Math.sin(h * 5 + a + hr[1]) + 0.1 * Math.sin(a * 7.3 + hr[2]) * Math.sin(h * 11 + hr[3]) + 0.06 * Math.sin(a * 17 + h * 9);
  // Kiremit harpuşta: L saçak çizgisi [[a, h]..]; ön uçları dalga dalga görünür
  function harpusta(M, L, k0 = KD) {
    const D = [0]; for (let i = 1; i < L.length; i++) D.push(D[i - 1] + Math.hypot(L[i][0] - L[i - 1][0], L[i][1] - L[i - 1][1])); const at = (s) => { let i = 1; while (i < L.length - 1 && D[i] < s) i++; const f = (s - D[i - 1]) / (D[i] - D[i - 1] || 1), p = L[i - 1], q = L[i], l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1; return [p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f, (q[0] - p[0]) / l, (q[1] - p[1]) / l]; };
    const ara = 0.155, n = Math.round(D.at(-1) / ara), m = cep ? 5 : 8, orta = -k0 / 2, on = 0.24, ar = -k0 - 0.12, yk = 0.17, Yk = Y("Kiremit"); // d boyunca yükselti
    const kal = (d) => yk * (d > orta ? (on - d) / (on - orta) : (d - ar) / (orta - ar));
    const boru = (s, ust, q0, dA, dB, c, uc) => { const [a, h, tx, th] = at(s), e = (r() - 0.5) * 0.012, F = (i, d, q) => { const f = (i / m) * PI, y = (ust ? Math.sin(f) * q * 0.86 + 0.026 : -Math.sin(f) * q * 0.55 + 0.045) + kal(d); return M(a + tx * (Math.cos(f) * q + e) - th * y, h + th * Math.cos(f) * q + tx * y, d); }; ag(Yk, (i, j) => F(i, j ? dB : dA, j ? q0 * 0.86 : q0), m, 1, (i, j) => kar(c, (ust ? 0.72 + 0.28 * Math.sin((i / m) * PI) : 0.5) * (j ? 0.92 : 1)));
      if (uc) for (let i = 0; i < m; i++) Yk.dort(F(i, dA, q0 - 0.017), F(i, dA, q0), F(i + 1, dA, q0), F(i + 1, dA, q0 - 0.017), uv0, kar(c, 0.8)); };
    for (let i = 0; i <= n; i++) { const s = Math.min(D.at(-1) - 0.001, i * ara + 0.001), c = () => kar(sec(R.kiremit), 0.8 + r() * 0.26); for (const [p, q] of [[on, (on + orta) / 2 - 0.02], [(on + orta) / 2 + 0.02, orta], [ar, (ar + orta) / 2 + 0.02], [(ar + orta) / 2 - 0.02, orta]]) { const o1 = p + (p === on || p === ar ? (r() - 0.5) * 0.03 : 0); boru(s, 1, 0.07, o1, q, c(), 1); if (i < n) boru(s + ara / 2, 0, 0.074, o1 - Math.sign(p - q) * 0.02, q, c(), 0); } }
    for (let i = 0; i < n; i++) { const p = at(i * ara), q = at(Math.min(D.at(-1), (i + 1) * ara)); for (const [d0, d1] of [[on - 0.05, orta], [orta, ar + 0.05]]) Y("Siva").dort(M(p[0], p[1] + kal(d0) - 0.02, d0), M(q[0], q[1] + kal(d0) - 0.02, d0), M(q[0], q[1] + kal(d1) - 0.02, d1), M(p[0], p[1] + kal(d1) - 0.02, d1), uv0, kar(R.siva, 0.55)); }
  }
  // Saçak altındaki dışa açılan sıva bandı: alt ve üst çizgi arası
  const band = (M, AL, US, m = 6) => ag(Y("Siva"), (i, j) => { const s = j / m, p = AL[i], q = US[i]; return M(p[0] + (q[0] - p[0]) * s, p[1] + (q[1] - p[1]) * s, gen(s)); }, AL.length - 1, m, (i, j) => { const p = AL[i]; return kar(R.siva, lekeS(p[0], p[1] + j * 0.06) * (1 - 0.32 * (j / m) ** 2)); }, (i, j) => [(AL[i][0] + (US[i][0] - AL[i][0]) * (j / m)) / 4, (AL[i][1] + (US[i][1] - AL[i][1]) * (j / m)) / 4]);
  const sira = (a, b, h, n) => Array.from({ length: n + 1 }, (_, i) => [a + ((b - a) * i) / n, h]);
  const iri = (M, u0, u1, h0, h1, delik, ton, ek) => orgu(Y("Tas"), Y("Siva"), M, { u0, u1, h0, h1, dip: -0.004, pah: 0.018, ara: 0.16, r, ince: !cep, delik, ton, ...ek });
  // Moloz örgü: kutular [[u0, u1, h0, h1]..]; aralarındaki boşluklar pencere yerleridir
  const moloz = (M, L, ton, ek = {}) => { for (const [u0, u1, h0, h1] of L) T.moloz(M, h0, h1, u0, u1, R.moloz, R.kirmizi, { boy: [0.125, 0.205], en: [0.15, 0.46], ton, ...ek }); };
  function onDuvar() {
    const ton = eskime(r, { H: SD, ak: 0.18, nem: 0.2, leke: 0.11, nemH: 0.8, akH: 0.8 });
    moloz(M0, [[L0, L1, 0.71, 1.2], [L0, -3.66, 1.2, SD], [-3.66, -2.1, 2.72, SD], [-2.1, -PW - 0.24, 1.2, SD], [PW + 0.24, L1, 1.2, SD]], ton);
    for (const e of [-1, 1]) pano("ayTas", M0, D4(...(e > 0 ? [PW + 0.1, PW + 0.25] : [-PW - 0.25, -PW - 0.1]), 1.2, 2.52), -0.003, R.kirmizi);
    // Altta iri taşlar, arada devşirme mermer şeritler
    const dip = { boy: [0.24, 0.29], en: [0.4, 1.3], g: 0.004, kose: 0.035, oyn: 0.01, kal: [0.004, 0.016], K: R.dip, harc: R.dipHarc }; iri(M0, L0, L1, -0.12, 0.52, [], ton, dip); iri(M0, L0, L1, 0.52, 0.71, [dik(-2.1, 0.68, 0.5, 0.72), dik(0.28, 0.75, 0.5, 0.72), dik(4.1, 0.6, 0.5, 0.72)], ton, { ...dip, en: [0.35, 0.9], K: R.dip });
    for (const [x, w, c] of [[-2.1, 1.35, 0], [0.28, 1.49, 1], [4.1, 1.19, 0]]) kutu(mr, M0, x, 0.525, w, 0.18, -0.02, 0.045, kar(R.serit[c], 0.9)); iz(T, "ay", M0, L0, L1, -0.1, 1.0, { ad: "Nem", d: 0.05, k: 1, w: 5 });
    // Kemerli pencere: taş söve, başlık taşı, tuğla kemer, mermer denizlik
    for (const e of [-1, 1]) { const x = e * (PW + 0.1); kutu("ayTas", M0, x, P0, 0.2, 0.62, -0.4, 0.03, R.sove[0], 0.9); kutu("ayTas", M0, x, P0 + 0.622, 0.2, 2.5 - P0 - 0.624, -0.4, 0.03, R.sove[1], 0.9); kutu("ayTas", M0, e * (PW + 0.133), 2.502, 0.266, 0.236, -0.4, 0.036, kar(R.sove[0], 1.02), 0.9); pano("ayTugla", M0, D4(...(e > 0 ? [PW, PW + 0.275] : [-PW - 0.275, -PW]), PY, SD + 0.03), 0.004, kar(R.kirmizi, 0.85)); }
    kutu(mr, M0, 0.02, 1.16, 2.1, 0.17, -0.4, 0.12, R.denizlik, 0.75); kutu(mr, M0, 0.02, 1.3, 2.16, 0.042, -0.4, 0.15, kar(R.denizlik, 1.05), 0.8);
    const I = yayN(PW, PK, PY, 0.02, 48), D = yayN(PW + TG, PK + TG, PY, 0.02, 48); kemerTas(Y("Tugla"), M0, I, D, 62, 0.02, () => kar(sec(R.tugla), 0.86 + r() * 0.24), { dd: 0.01, bos: 0.0045, derz: kar(R.kirmizi, 1.08) }); yanlar("ayTugla", M0, I, 0.02, -KD, kar(R.kirmizi, 0.8)); for (const e of [-1, 1]) Y("Siva").dort(M0(e * PW, P0, -0.39), M0(e * PW, P0, -KD), M0(e * PW, PY, -KD), M0(e * PW, PY, -0.39), uv0, kar(R.kirmizi, 0.8));
    // Sıva alınlık: tuğla kuşağın dışından kiremide doğru açılır
    const n = 44, f0 = Math.asin((SD - PY) / (PK + TG)), al = [], us = [], Rg = (GW * GW + (GH - SC) ** 2) / (2 * (GH - SC)), q0 = Math.asin(GW / Rg); for (let i = 0; i <= n; i++) { const f = PI - f0 - ((PI - 2 * f0) * i) / n, q = -q0 + (2 * q0 * i) / n; al.push([Math.cos(f) * (PW + TG), PY + Math.sin(f) * (PK + TG)]); us.push([Math.sin(q) * Rg, GH - Rg + Rg * Math.cos(q)]); }
    band(M0, al, us, 7); const a0 = al[0][0]; for (const [p, q, s] of [[L0, a0, -GW], [-a0, L1, GW]]) { const k = 16, z = p === L0; band(M0, sira(p, q, SD, k), z ? sira(p, s, SC, k) : sira(s, q, SC, k)); kutu("ayTugla", M0, (p + q) / 2, SD - 0.035, q - p, 0.036, -0.05, 0.03, kar(R.siva, 0.72)); }
    profil(Y("Siva"), M0, al, [[-0.012, 0.018, 0.5], [0, 0.034, 0.9], [0.02, 0.022, 0.9]], R.siva);
    harpusta(M0, [[L0 - 0.1, SC], ...us, [L1 + 0.1, SC]]);
    // Hazireye bakan yüz
    const N = (u, h, d = 0) => M0(-u, h, -KD - d), PB = [[-PW, P0], [PW, P0], ...yayN(PW, PK, PY, 0.02, 30).reverse()]; pano("aySiva", N, [[-L1, SD], [-GW, SD], [-GW, P0 - 0.2], [GW, P0 - 0.2], [GW, SD], [-L0, SD], [-L0, SC], ...us.map(([a, h]) => [-a, h]), [-L1, SC]].map((q) => q), 0, kar(R.siva, 1.05), undefined, [PB]);
    moloz(N, [[-L1, -GW, HZ - 0.2, SD], [-GW, GW, HZ - 0.2, P0], [GW, 2.29, HZ - 0.2, SD], [2.29, 3.47, HZ - 0.2, P0], [2.29, 3.47, 2.55, SD], [3.47, -L0, HZ - 0.2, SD]], ton, { boy: [0.16, 0.24], en: [0.22, 0.55] });
    // Soldaki düz pencere: beyaz mermer söve
    { const x0 = -3.47, x1 = -2.29, c = R.beyaz, w = 0.18; for (const x of [x0 - w / 2, x1 + w / 2]) kutu(mr, M0, x, P0, w, 2.55 - P0, -0.35, 0.04, c); kutu(mr, M0, (x0 + x1) / 2, 2.55, x1 - x0 + 2 * w, 0.17, -0.35, 0.042, kar(c, 0.97)); kutu(mr, M0, (x0 + x1) / 2, 1.16, x1 - x0 + 2 * w + 0.12, 0.18, -0.35, 0.12, kar(R.denizlik, 1.05)); for (const x of [x0, x1]) Y("Siva").dort(M0(x, P0, -0.34), M0(x, P0, -KD), M0(x, 2.55, -KD), M0(x, 2.55, -0.34), uv0, R.kirmizi); Y("Siva").dort(M0(x0, 2.55, -0.34), M0(x1, 2.55, -0.34), M0(x1, 2.55, -KD), M0(x0, 2.55, -KD), uv0, R.kirmizi); sebeke(x0, x1, P0, () => 2.55, 2.55, 11); }
    sebeke(-PW, PW, P0, yayF(PW, PK, PY, 0.02), PY + PK, 13);
    // Karekodlu tanıtım levhasının yerinde yazısız levha
    kutu("ayBoya", M0, -1.13, 1.87, 0.2, 0.28, 0.025, 0.037, renk("#cfd2d4")); kutu("ayBoya", M0, -1.13, 1.91, 0.14, 0.14, 0.037, 0.039, renk("#7d8386"));
  }
  // Lokmalı demir şebeke: çubuklar kemeri izler, kesişmelerde köşeli lokma
  function sebeke(x0, x1, y0, f, tp, n) {
    const d = -0.13, w = x1 - x0, m = (x0 + x1) / 2, a = w / (n + 0.6), k = Math.floor((tp - y0) / a), c = R.demir, U = (i) => x0 + a * 0.8 + i * a, H = (j) => y0 + a * (0.55 + j), yari = (h) => { let q = w / 2; while (q > 0.02 && f(m + q * 0.999) < h) q -= 0.008; return q; };
    for (let i = 0; i < n; i++) cubuk(S, "ayBoya", M0(U(i), y0, d), M0(U(i), f(U(i)), d), 0.0095, c, 6); for (let j = 0; j < k; j++) { const q = yari(H(j)); if (q > 0.06) cubuk(S, "ayBoya", M0(m - q, H(j), d), M0(m + q, H(j), d), 0.0085, c, 6); }
    for (let i = 0; i < n; i++) for (let j = 0; j < k; j++) if (H(j) < f(U(i)) - 0.03) { const u = U(i), h = H(j), z = 0.0235; if (cep) kutu("ayBoya", M0, u, h - z * 0.8, z * 1.6, z * 1.6, d - 0.015, d + 0.018, c); else for (const e of [-1, 1]) cubuk(S, "ayBoya", M0(u, h, d), M0(u, h + e * z, d), z, kar(c, e > 0 ? 1.15 : 0.95), 6); }
    const L = [[x0 + 0.012, y0], ...Array.from({ length: 25 }, (_, i) => { const u = x0 + 0.012 + ((w - 0.024) * i) / 24; return [u, Math.max(y0, f(u) - 0.012)]; }), [x1 - 0.012, y0], [x0 + 0.012, y0 + 0.012]]; for (let i = 1; i < L.length; i++) cubuk(S, "ayBoya", M0(...L[i - 1], d), M0(...L[i], d), 0.013, kar(c, 0.85), 6);
  }
  function yanDuvar(p, q) { const M = hat(p, q), L = M.l, ton = eskime(r, { H: SD, ak: 0.2, nem: 0.25, leke: 0.1 }), ek = { boy: [0.16, 0.24], en: [0.22, 0.55] }, N = (u, h, d = 0) => M(L - u, h, -KD - d); moloz(M, [[0, L, -0.1, SD]], ton, ek); moloz(N, [[0, L, HZ - 0.2, SD]], ton, ek); band(M, sira(0, L, SD, 8), sira(0, L, SC, 8)); pano("aySiva", N, D4(0, L, SD, SC), 0, R.siva); harpusta(M, [[0, SC], [L, SC]]); }

  /* ---------- Sokak ve hazire ---------- */
  function cevre() {
    const n = 10, m = 7, a0 = -9, a1 = 10, b0 = BW - 0.1, b1 = 14; for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const x = (k) => a0 + ((a1 - a0) * k) / n, y = (k) => b0 + ((b1 - b0) * k) / m, K = [[x(i), y(j + 1)], [x(i), y(j)], [x(i + 1), y(j)], [x(i + 1), y(j + 1)]]; Y("Sokak").dort(...K.map(([a, b]) => V(a, b, 0.012 * Math.sin(a * 0.9) * Math.sin(b * 0.7))), K.flatMap(([a, b]) => [a / 2.4, b / 2.4]), R.sokak); }
    for (let i = 0; i < (cep ? 30 : 110); i++) ot(Y("Ot"), V(L0 + r() * (L1 - L0), BW + 0.04 + r() * 0.05, 0), 0.04 + r() ** 2 * 0.16, r, R.ot, 4);
    Y("Beton").duz(Q(L0, L1 - 0.3, -7.5, BW - KD + 0.1), null, g + HZ, R.toprak, 3); for (let i = 0; i < (cep ? 260 : 1300); i++) { const a = L0 + 0.4 + r() * (L1 - L0 - 1.1), b = -5.5 + r() * 8.5; if (Math.max(Math.abs(a), Math.abs(b)) < A + 0.18) continue; ot(Y("Ot"), V(a, b, HZ), 0.05 + r() ** 2 * 0.17, r, R.ot, 4); }
    // Yanlarda birkaç yazısız mezar taşı; başlar kıbleye göre güneybatıda
    const Hz = hazireTas(S, "ay", T, r), az = Math.atan2(X.n[0], X.n[1]), uc = ["omuz", "yay", "sivri"], bs = ["kavuk", "kubbe", "kavuk", "duz"]; [[-3.3, -0.9], [-4.5, -1.1], [-5.7, -0.8], [-3.7, 1.7], [-5.2, 1.6], [3.3, -3.4], [4.6, -4.2], [5.8, -1.2], [2.2, -4.4], [0.9, -4.8]].forEach(([a, b], i) => { const c = R.sahide[i % 4], y = g + HZ, l = 1.7; for (const e of [-1, 1]) { S.kutu("ayDuz", P(a + e * 0.34, b), t, y - 0.1, 0.1, l, 0.3, kar(c, 0.86), 0.8); S.kutu("ayDuz", P(a, b + e * (l / 2 - 0.05)), t, y - 0.1, 0.58, 0.1, 0.3, kar(c, 0.86), 0.8); } const h = 1.0 + r() * 0.5; i % 2 ? Hz.sutun(P(a, b - l / 2 + 0.16), y + 0.1, az, { R: 0.12, H: h, bas: bs[i % 4], cell: 1, c }) : Hz.levha(P(a, b - l / 2 + 0.16), y + 0.1, az, { w: 0.4, H: h + 0.15, uc: uc[i % 3], cell: 1, c }); Hz.levha(P(a, b + l / 2 - 0.14), y + 0.1, az, { w: 0.32, H: 0.6 + r() * 0.3, uc: "yay", cell: 1, c }); });
    for (const [a, b, q, h] of [[-6.0, 2.5, 0.6, 1.2], [6.0, 0.6, 0.55, 1.1], [5.9, -3.2, 0.7, 1.4]]) gurCali(S, "ayOt", P(a, b), g + HZ - 0.05, { R: q, H: h, n: 1500 * q, L: R.yaprak, r, boy: 0.055 });
  }
  o.yap = () => {
    const bos = (x, y) => { const [a, b] = ab(x, y); return a > -9 && a < 9 && b > -8 && b < 14; }; aralikAc(S, o, bos); bosalt(S, o, [[-9, 9, -8, 14]]); agacEkle(S, [["cinar", ...P(3.7, -2.7), 1.25, "cinar"], ["cinar", ...P(9.5, -5), 1.0, "ihlamur"], ["servi", ...P(8.6, 0.5), 0.9]]);
    ust(); sutunlar(); kaide(); sanduka(); onDuvar(); yanDuvar([L1, BW], [L1, -6]); yanDuvar([L0, -2.6], [L0, BW - KD]); cevre();
  };
  // Çevre (30. tur): yalnız fotoğraflarda görülen parçalar
  return cevre30(S, o, (A) => {
    // Duvarın üstünden taşan, güz sarısı yapraklı ağaç ve hazirenin içindeki çalılar
    A.fidan(P(2.6, -1.4), { H: 7.2, R: 2.5, n: 4600, b: 0.12, K: ["#c99a1f", "#b98a22", "#d3ad3a", "#96862c"].map(A.renk) }); A.fidan(P(5.4, 0.6), { H: 6.0, R: 1.9, n: 2800, b: 0.12, K: ["#c99a1f", "#b98a22", "#d3ad3a", "#96862c"].map(A.renk) }); for (const [a, b] of [[-3.6, 1.8], [2.6, 2.2], [4.6, 2.4], [-5.2, 0.4]]) A.cali(P(a, b), { R: 0.6, H: 0.9, n: 520, b: 0.07 }); A.dokuk(P(1.6, 5.2), 2.6, 90, ["#c99a1f", "#b98a22", "#d3ad3a", "#96862c"].map(A.renk));
  });
}
