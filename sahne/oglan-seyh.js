// OĞLAN ŞEYH İBRÂHİM EFENDİ TÜRBESİ, SEBİLİ VE ÇEŞMESİ (Aksaray, Murad Paşa Camii avlusu): mermer kaplı alçak uzun cephe; solda taşkın köşeli sebil, ortada kemerli kapı ve iki sivri pencere, sağda çift sütunlu çeşme.
// Dayanak: Commons'taki tek serbest dış fotoğraf (ölçüler ve kamera ondan çözüldü).
// Tahminler: yapının haritada izi yok; yeri kayıttaki noktadan, doğrultusu yanındaki sokaktan alındı. Sebilin sol ucu, arka ve yan yüzler, dam görünmüyor, sade tutuldu. Kitabeler okunacak kadar net olmadığından yerlerine kıvrık dal kondu.
import { renk } from "./yapi.js";
import { cevre as cevreEk, komsu } from "./bulut-c-cevre.js";
import { rasgele } from "./dokular.js";
import { cubuk } from "./hudayi.js";
import { takim } from "./tahir-zuhre-orgu.js";
import { Mt } from "./bursevi-hayrani-doku.js";
import { ayikla, T_ } from "./fatma-hanim-ortak.js";
import { kar, PI, aralikAc, yayN, kemerTas, levhaM } from "./cimcime-ortak.js";
import { soMalzeme, silmeCok, lokma } from "./surici-orgu.js";
import { D4, mermerM, sutun, yerM } from "./pasa-ortak.js";
import { yonV, kupTasT } from "./dort-turbe-ortak.js";
import { cepheM, acikP, acikYan, yolCubuk, dalT, zeminK } from "./bulut-k-ortak.js";
import { yasli } from "./bulut-c-yas.js";

// Tane, liken ve yağmur izi: fotoğraftaki yıpranmaya göre, ek doku belleği istemeden
const YAS = { ogsMermer: { tane: 0.45, liken: 0.4, iz: 0.45, ton: [0.9, 0.9, 0.88], lk: [0.33, 0.32, 0.28] }, ogsKit: { tane: 0.3, liken: 0.2, iz: 0.25, lk: [0.33, 0.32, 0.28] }, ogsKit2: { tane: 0.3, liken: 0.2, iz: 0.25, lk: [0.33, 0.32, 0.28] } };

const R = { m: T_(["#ebe6db", "#e0dcd2", "#f0ebdf", "#d8d5cd"]), eski: T_(["#c2beb3", "#b2afa5", "#cbc6ba"]), ayna: T_(["#d9d2c3"])[0], koyu: T_(["#83857f"])[0], demir: T_(["#1c2124"])[0], cit: T_(["#25363a"])[0], beyaz: T_(["#cfd4d9"])[0], gri: T_(["#8f98a3"])[0], derz: T_(["#8b8880"])[0], sari: T_(["#8a7440"])[0] };
const AZ = 145, SOL = -7.63, SAG = 8.64, SD = 1.12, PAH = -1.12, ARKA = -4.2, OR = [4.6, 1.4]; // OR: cephenin ortası
const malz = (cep) => soMalzeme("ogs", cep, 1655, (Y) => ({ ogsMermer: mermerM(Y, 1656, "#f4f1ea", 0.8), ogsKit: levhaM(dalT(512, 640, "#d9d2c3", "#a59b88", { sira: 7, en: 4, kenar: 6 }), cep, { roughness: 0.8 }), ogsKit2: levhaM(dalT(512, 256, "#dbd8d0", "#aaa69c", { sira: 3, en: 4, kenar: 6, tohum: 9 }), cep, { roughness: 0.8 }), ogsYol: yerM(Y, kupTasT(1658, [196, 192, 184], { sira: 7, en: [130, 260], derz: "#99958c", renkO: 1 })), ogsPerde: Mt({ roughness: 0.9 }) }));
export function oglanSeyh(S) {
  const n = yonV(AZ), t = [-n[1], n[0]], O = [OR[0] - t[0] * 0.5, OR[1] - t[1] * 0.5], g = S.ham(0, 0) + 0.18, r = rasgele(1655), cep = !!S.cep, M = cepheM(O, AZ, g), Q = M.q, W = (u, d, h) => M(u, h, d);
  const P = [[SOL, 0], [SOL - PAH, SD], [PAH, SD], [0, 0], [SAG, 0], [SAG, ARKA], [SOL, ARKA]], POL = P.map(([u, d]) => Q(u, d));
  const yuz = (a, b) => { const A = Q(...P[a]), B = Q(...P[b]), l = Math.hypot(B[0] - A[0], B[1] - A[1]), T = [(B[0] - A[0]) / l, (B[1] - A[1]) / l], N = [T[1], -T[0]], F = (u, h, d = 0) => [A[0] + T[0] * u + N[0] * d, A[1] + T[1] * u + N[1] * d, g + h]; F.l = l; return F; };
  const TER = 3.1, yer = zeminK(g, [[M, SOL - 0.6, SAG + 1.2, ARKA - 0.5, TER, () => -0.06, 1.2], [M, SOL - 2, SAG + 3, TER + 0.4, TER + 7, () => -0.42, 6]]);
  const o = {
    C: O, g, W: (x, y, h) => [x, y, g + h], F: 0, T: (x, y) => [x, y], merkez: Q(0.9, 0.2), yari: 9, on: yonV(AZ - 4), tepe: 6, vakit: "ogle", hedefKay: [0, 0], engeller: [], insanOto: 0, icKat: g, icMalzeme: () => yasli(malz(cep), YAS), yama: { m: Q(0.5, 1), y: 16 }, yayDar: [-8, 8], yer,
    serbest: (x, y) => { const [u, d] = M.ters(x, y); return u > SOL - 0.4 && u < SAG + 0.4 && d > ARKA - 0.4 && d < (u < 0 ? SD + 0.4 : 0.75) ? false : undefined; },
    dolu: [POL], sil: (b) => { const [u, d] = M.ters(...b.m); return u > SOL - 2 && u < SAG + 3 && d < 9 && d > -26; }, alan: [["kaldirimZ", [Q(SOL - 3, TER + 9), Q(SAG + 4, TER + 9), Q(SAG + 4, ARKA - 1), Q(SOL - 3, ARKA - 1)]]],
    agac: [["cinar", ...Q(SOL - 1.2, 3.4), 1.0], ["cinar", ...Q(SAG + 4.2, -0.8), 0.85], ["cinar", ...Q(SAG + 5.4, 4.6), 0.8]], yuru: [...Q(2, 8), ...Q(2, 0)]
  };
  o.bakisSec = () => { const dikey = globalThis.innerWidth < globalThis.innerHeight * 0.8; o.bakis = { u: yonV(AZ - 4), e: 0.05, d: dikey ? 35 : 14.8 }; }; o.bakisSec();
  o.ziyaret = () => [
    { yol: [W(4.4, 11.6, 1.1), W(4.0, 10.4, 1.1)], bak: M(0.6, 2.7), ad: "Oğlan Şeyh İbrâhim Efendi Türbesi", yazi: "Vahdet-i vücûd üzerine şiirleriyle tanınan İbrâhim Efendi 1655’te vefat etti. Bu mermer kaplı yapıyı 1870-71’de Mehveş Hanım, türbe ve sebil olarak yaptırdı. Yapının baktığı yön yaklaşık çizildi." },
    { yol: [W(6.8, 6.6, 1.35), W(6.2, 4.7, 1.5)], bak: M(6.05, 2.35), ad: "Çeşme", yazi: "Sağ baştaki çeşme 1874 tarihlidir. Aynataşının iki yanında çifte sütunlar vardır. Kitabeleri fotoğraftan güvenle okunamadığı için yerlerine sade kıvrık dal kondu." },
    { yol: [W(-1.0, 6.4, 1.4), W(-2.2, 5.4, 1.5)], bak: M(-2.9, 2.75, SD), ad: "Sebil", yazi: "Demir şebekeli geniş kemerli pencereler hem sebil hem dua penceresi olarak kullanılırdı. Sebilin sol ucu fotoğrafta görünmediği için yaklaşık çizildi." },
    { yol: [W(2.3, 6.6, 1.3), W(1.95, 5.2, 1.5)], bak: M(1.9, 2.0), ad: "Kapı", yazi: "Dergâh 1957’de yol açılırken yıkıldı; türbe, sebil ve çeşme buraya taşınıp 1964’te yeniden kuruldu. İçinin fotoğrafı bulunmadığından ziyaret kapıda biter. Burada bir Fâtiha okunur." }
  ];
  o.insan = () => [];
  const T = takim(S, "ogs", { r, L: R.m, dz: R.derz }), { Y, sec, pano, kutu } = T, uv = (u, h) => [u / 4 + 0.13, h / 4];
  // Alçak, sade göbek (fotoğraftaki kabartmanın ayrıntısı seçilmiyor)
  const gobek = (F, x, h, q, d, c) => { const m = cep ? 12 : 26, P = (k, i, z) => { const f = (i / m) * 2 * PI; return F(x + q * k * Math.cos(f), h + q * k * Math.sin(f), d + z); }; for (const [a, b, z0, z1, t] of [[0.88, 1, 0.022, 0.004, 0.96], [0, 0.88, 0.022, 0.022, 1]]) for (let i = 0; i < m; i++) Y("Mermer").dort(P(a, i, z0), P(b, i, z1), P(b, i + 1, z1), P(a, i + 1, z0), [0, 0, 0.03, 0, 0.03, 0.03, 0, 0.03], kar(c, t)); };
  const derz = (F, L) => { for (const [u, h, w, b] of L) kutu("ogsBoya", F, u, h, w, b, 0, 0.003, R.derz); };
  // Demir şebekeli kemerli sebil penceresi
  function sebilPen(F, x, w, a, y, c) {
    const N = yayN(w, w, y, 0, cep ? 14 : 28, x), p = acikP(x, w, a, N), dip = -0.3; acikYan(T, "ogsMermer", F, p, 0, dip, kar(c, 0.8)); pano("ogsKara", F, p, dip + 0.004);
    const e = 0.13; kemerTas(Y("Mermer"), F, N, yayN(w + e, w + e, y, 0, cep ? 14 : 28, x), 9, 0.045, () => kar(sec(R.eski), 1.05), { dd: 0.05, bos: 0.002 }); for (const s of [-1, 1]) { kutu("ogsMermer", F, x + s * (w + e / 2), a, e, y - a - 0.12, 0, 0.045, c); kutu("ogsMermer", F, x + s * (w + e / 2), y - 0.14, e + 0.07, 0.14, 0, 0.08, kar(c, 1.05)); }
    lokma(S, "ogsDemir", F, x - w, x + w, a, y, -0.27, R.demir, { a: 0.17, q: 0.012, k: 0.026 }); const nk = Math.round(w * 12); for (let i = 1; i < nk; i++) { const t = (PI * i) / nk; cubuk(S, "ogsDemir", F(x + Math.cos(t) * w * 0.28, y + Math.sin(t) * w * 0.28, -0.27), F(x + Math.cos(t) * w, y + Math.sin(t) * w, -0.27), 0.011, R.demir, 5); } for (const k of [0.28, 0.55, 0.8]) yolCubuk(S, "ogsDemir", F, yayN(w * k, w * k, y, 0, 18, x), -0.27, 0.011, R.demir);
    kutu("ogsMermer", F, x, a - 0.09, 2 * w + 0.36, 0.09, -0.3, 0.09, kar(c, 1.05));
  }
  function sebil() {
    const K = [yuz(0, 1), yuz(1, 2), yuz(2, 3)], A = 1.05; K.forEach((F, i) => {
      const L = i === 1 ? [[1.44, 0.93, 3.13], [4.06, 0.93, 3.13]] : [[F.l / 2 - (i ? 0.13 : -0.13), 0.36, 3.74]], c = R.eski[i % 3], dl = L.map(([x, w, y]) => acikP(x, w, A, yayN(w, w, y, 0, cep ? 14 : 28, x)));
      pano("ogsMermer", F, D4(0, F.l, 0, 4.6), 0, R.eski[0], (u, h) => [(u + i * 2.1) / 4, h / 4], dl); L.forEach((q) => sebilPen(F, q[0], q[1], A, q[2], c));
      kutu("ogsMermer", F, F.l / 2, 0, F.l + 0.06, 0.24, 0, 0.07, R.eski[1]); for (const [x, w] of L) kutu("ogsMermer", F, x, 0.34, 2 * w - 0.1, 0.5, 0, 0.03, kar(R.eski[2], 1.05));
      if (i === 1) for (const x of [0.2, 2.75, F.l - 0.2]) { gobek(F, x, 4.13, 0.2, 0.012, R.eski[2]); }
    });
  }
  function govde() {
    // Orta bölüm ve sağ duvar
    const kx = 1.9, kw = 0.7, KN = yayN(0.74, 0.74, 3.45, 0, cep ? 16 : 30, kx), SX = [[0.54, 0.29], [3.295, 0.29]], siv = (x, w, e = 0) => [[x - w - e, 1.9 - e], [x + w + e, 1.9 - e], [x + w + e, 3.2], [x + w * 0.55 + e * 0.6, 3.66], [x, 4.14 + e * 1.6], [x - w * 0.55 - e * 0.6, 3.66], [x - w - e, 3.2]];
    pano("ogsMermer", M, D4(0, 4.25, 0, 4.6), 0, R.m[1], uv, [[[kx - kw, 0.08], [kx + kw, 0.08], [kx + kw, 3.45], ...[...KN].reverse(), [kx - kw, 3.45]], ...SX.map(([x, w]) => siv(x, w))]);
    pano("ogsMermer", M, D4(4.25, SAG, 0, 5.0), 0, R.m[2], uv, [acikP(6.02, 0.545, 0.3, yayN(0.545, 0.34, 2.62, 0, 18, 6.02))]);
    derz(M, [[2.1, 0.62, 0.02, 0.006], [3.1, 1.75, 2.3, 0.006], [0.5, 1.75, 0.96, 0.006], [0.55, 1.05, 1.0, 0.006], [3.4, 1.05, 1.5, 0.006], [3.4, 0.5, 1.5, 0.006], [3.95, 0, 0.006, 4.6], [0.1, 3.05, 0.2, 0.006], [2.88, 3.05, 0.12, 0.006], [3.95, 3.05, 0.5, 0.006], [2.1, 4.35, 4.1, 0.006], [8.2, 1.2, 0.86, 0.006], [8.2, 2.35, 0.86, 0.006]]); kutu("ogsMermer", M, 2.1, 0, 4.3, 0.12, 0, 0.05, R.m[3]);
    // Kapı: beyaz çift kanat, üstü ışınlı camlı kemer
    { const p = [[kx - kw, 0.08], [kx + kw, 0.08], [kx + kw, 3.45], ...[...KN].reverse(), [kx - kw, 3.45]], d = -0.2; acikYan(T, "ogsMermer", M, p, 0, d - 0.05, kar(R.m[1], 0.8)); const u0 = kx - kw, u1 = kx + kw, b = "ogsBoya", c = R.beyaz; pano("ogsCam", M, acikP(kx, 0.74, 3.45, yayN(0.74, 0.74, 3.45, 0, 24, kx)), d - 0.02); pano("ogsPerde", M, D4(u0, u1, 1.4, 3.3), d - 0.03, [0.8, 0.83, 0.88]);
      kutu("ogsMermer", M, kx, 3.27, 2 * kw + 0.1, 0.17, d - 0.04, 0.03, R.m[0]); for (const x of [u0 + 0.045, u1 - 0.045]) kutu(b, M, x, 0.08, 0.09, 3.19, d - 0.05, d + 0.03, c); for (const h of [2.38, 3.18]) kutu(b, M, kx, h, 2 * kw, 0.09, d - 0.05, d + 0.03, c); kutu(b, M, kx, 0.08, 0.09, 3.15, d - 0.05, d + 0.035, c);
      for (const e of [-1, 1]) { const X = kx + e * 0.35; kutu(b, M, X, 0.1, 0.6, 1.22, d - 0.05, d, kar(c, 0.97)); kutu(b, M, X, 0.2, 0.44, 0.98, d, d + 0.012, kar(c, 0.9)); kutu(b, M, X, 0.26, 0.34, 0.86, d, d + 0.02, c); for (const s of [-1, 1]) kutu(b, M, X + s * 0.27, 0.1, 0.07, 2.28, d - 0.05, d + 0.015, c); kutu(b, M, X, 1.3, 0.6, 0.09, d - 0.05, d + 0.015, c); for (let i = 0; i < 6; i++) { kutu("ogsPerde", M, X - 0.21 + i * 0.083, 1.4, 0.03, 0.96, d - 0.03, d - 0.018, kar(c, 0.55 + (i % 3) * 0.17)); kutu("ogsPerde", M, X - 0.21 + i * 0.083, 2.48, 0.03, 0.7, d - 0.03, d - 0.018, kar(c, 0.55 + ((i + 1) % 3) * 0.17)); } }
      for (let i = 0; i <= 8; i++) { const t = (PI * i) / 8; cubuk(S, "ogsDemir", M(kx + Math.cos(t) * 0.18, 3.46 + Math.sin(t) * 0.18, d), M(kx + Math.cos(t) * 0.73, 3.46 + Math.sin(t) * 0.73, d), 0.013, R.gri, 5); } for (const q of [0.18, 0.46]) yolCubuk(S, "ogsDemir", M, yayN(q, q, 3.46, 0, 16, kx), d, 0.013, R.gri);
      kemerTas(Y("Mermer"), M, KN, yayN(1.02, 1.02, 3.45, 0, cep ? 16 : 30, kx), 11, 0.03, () => kar(sec(R.m), 0.97), { dd: 0.034, bos: 0.004, derz: R.derz }); for (const e of [-1, 1]) { kutu("ogsMermer", M, kx + e * (kw + 0.17), 0.1, 0.3, 3.2, 0, 0.03, R.m[0]); kutu("ogsMermer", M, kx + e * (kw + 0.18), 3.3, 0.36, 0.14, 0, 0.07, R.m[2]); gobek(M, kx + e * (kw + 0.17), 1.9, 0.09, 0.034, R.eski[2]); } kutu("ogsMermer", M, kx, 0, 2.2, 0.08, -0.25, 0.32, R.m[3]); }
    // İki dar sivri pencere
    for (const [x, w] of SX) { const p = siv(x, w), dis = siv(x, w, 0.09), d = -0.16; pano("ogsMermer", M, dis, 0.035, R.m[0], uv, [p]); acikYan(T, "ogsMermer", M, dis, 0, 0.035, R.m[0]); acikYan(T, "ogsMermer", M, p, 0.035, d - 0.03, kar(R.m[0], 0.75)); pano("ogsKara", M, p, d - 0.02); pano("ogsCam", M, D4(x - w, x + w, 1.9, 3.18), d - 0.005); kutu("ogsBoya", M, x, 3.16, 2 * w, 0.07, d - 0.02, 0.0, R.m[2]); for (const e of [-1, 1]) kutu("ogsBoya", M, x + e * (w - 0.025), 1.9, 0.05, 1.28, d - 0.02, d + 0.02, R.beyaz); kutu("ogsMermer", M, x, 1.75, 2 * w + 0.34, 0.1, 0, 0.09, R.m[0]);
      for (let i = 0; i < 4; i++) for (const e of [-1, 1]) { const Z = Array.from({ length: 7 }, (_, k) => [x + e * Math.sin((k / 6) * PI) * 0.13, 1.96 + (i + k / 6) * 0.29]); yolCubuk(S, "ogsDemir", M, Z, d + 0.01, 0.007, R.gri, 4); } }
  }
  function cesme() {
    const c = R.m, k = (u, h, w, b, d0, d1, q = 0) => kutu("ogsMermer", M, u, h, w, b, d0, d1, c[q]); // Tekne ve basamak
    k(6.02, -0.2, 3.56, 0.4, 0, 0.72, 3); k(6.02, 0.2, 1.12, 0.1, 0, 0.72, 1); for (const e of [-1, 1]) { k(6.02 + e * 1.19, 0.2, 1.2, 0.12, 0, 0.66, 0); k(6.02 + e * 1.19, 0.32, 1.12, 0.05, 0, 0.6, 2); } gobek((u, h, d) => M(u, h, d + 0.72), 6.02, 0.02, 0.13, 0.01, R.eski[2]);
    // Aynataşı: sığ kemerli niş, üstte dal bezemeli levha
    const N = yayN(0.545, 0.34, 2.62, 0, 18, 6.02), p = acikP(6.02, 0.545, 0.3, N), d = -0.09; acikYan(T, "ogsMermer", M, p, 0, d, kar(c[0], 0.8)); pano("ogsMermer", M, p, d, kar(R.ayna, 1.04), uv); const kp = acikP(6.02, 0.47, 1.86, yayN(0.47, 0.28, 2.6, 0, 16, 6.02)); pano("ogsKit2", M, kp, d + 0.012, [1, 1, 1], (u, h) => [(u - 5.55) / 0.94, (h - 1.86) / 1.04]); k(6.02, 1.72, 1.09, 0.07, d, d + 0.04, 0); kemerTas(Y("Mermer"), M, N, yayN(0.65, 0.445, 2.62, 0, 18, 6.02), 1, 0.03, () => c[0], { dd: 0.03, bos: 0 }); for (const e of [-1, 1]) k(6.02 + e * 0.6, 0.35, 0.11, 2.27, 0, 0.03);
    cubuk(S, "ogsDemir", M(6.02, 1.04, d), M(6.02, 1.04, d + 0.13), 0.022, R.sari, 8); cubuk(S, "ogsDemir", M(6.02, 1.04, d + 0.12), M(6.03, 0.96, d + 0.15), 0.016, R.sari, 8); cubuk(S, "ogsDemir", M(5.98, 1.09, d + 0.08), M(6.06, 1.09, d + 0.08), 0.01, R.sari, 6);
    // Çift sütunlar ve üstlerindeki saçak
    for (const u of [4.52, 5.27, 6.77, 7.52]) { const q = Q(u, 0.3); k(u, 0.37, 0.4, 0.07, 0.1, 0.5, 2); sutun(S, "ogs", q, g + 0.44, g + 3.02, 0.115, c[2], c[0], { cep }); k(u, 3.0, 0.32, 0.06, 0.13, 0.46, 0); for (const e of [-1, 1]) { const b = M(u + e * 0.12, 3.06, 0.47); cubuk(S, "ogsMermer", b, M(u + e * 0.12, 3.06, 0.12), 0.058, c[0], cep ? 7 : 12); } k(u, 3.08, 0.4, 0.08, 0.08, 0.5, 2); }
    for (const e of [-1, 1]) { k(6.02 + e * 1.125, 3.16, 1.16, 0.12, 0, 0.48, 1); k(6.02 + e * 1.125, 3.28, 1.24, 0.07, 0, 0.54, 0); } k(6.02, 3.28, 1.2, 0.07, 0, 0.1, 0); k(8.2, 3.28, 0.9, 0.07, 0, 0.05, 0);
    // Üst levhalar
    for (const u of [4.25, 5.4, 6.6, 7.7]) k(u, 3.35, 0.09, 1.65, 0, 0.06, 0); k(6.0, 3.4, 1.05, 1.42, 0, 0.03, 0); pano("ogsKit", M, D4(5.55, 6.45, 3.48, 4.72), 0.034, [1, 1, 1], (u, h) => [(u - 5.55) / 0.9, (h - 3.48) / 1.24]); for (const [u, w, a, b] of [[7.15, 0.62, 3.5, 0.55]]) { k(u, a, w, b, 0, 0.03, 1); pano("ogsKit2", M, D4(u - w / 2 + 0.05, u + w / 2 - 0.05, a + 0.05, a + b - 0.05), 0.034, [1, 1, 1], (x, h) => [(x - u + w / 2 - 0.05) / (w - 0.1), (h - a - 0.05) / (b - 0.1)]); } derz(M, [[7.15, 4.3, 1.0, 0.006], [4.82, 4.1, 1.05, 0.006]]);
  }
  function sacak() { // kuşak, diş sırası, korniş ve korkuluk duvarı
    const L = [[0, 0, 0.8], [0.05, 0.02, 0.9], [0.06, 0.07, 1], [0.02, 0.1, 0.8], [0.02, 0.4, 0.95], [0.06, 0.43, 0.8], [0.07, 0.6, 0.75], [0.2, 0.63, 0.7], [0.24, 0.68, 0.95], [0.25, 0.73, 1.02], [0.3, 0.77, 0.95], [0.3, 0.81, 1], [0.04, 0.84, 1]]; silmeCok(Y("Mermer"), POL, g + 4.55, L, kar(R.m[3], 0.96));
    silmeCok(Y("Mermer"), POL, g + 5.38, [[0.06, 0, 0.8], [0.06, 0.36, 0.85], [0.11, 0.37, 0.8], [0.11, 0.42, 1], [-0.24, 0.43, 1], [-0.24, 0.1, 0.8]], kar(R.eski[1], 0.8)); Y("Kursun").duz(POL, null, g + 5.46, R.gri, 4);
    const F = [yuz(0, 1), yuz(1, 2), yuz(2, 3), yuz(3, 4), yuz(4, 5)], a = cep ? 0.22 : 0.125; F.forEach((f, i) => { const n = Math.round(f.l / a); for (let j = 0; j < n; j++) kutu("ogsMermer", f, ((j + 0.5) * f.l) / n, 5.0, a * 0.55, 0.13, 0.06, 0.15, kar(R.m[i > 2 ? 1 : 3], 0.95)); });
  }
  function cevre() {
    for (const [a, b] of [[4, 5], [5, 6], [6, 0]]) { const F = yuz(a, b); pano("ogsMermer", F, D4(0, F.l, -0.5, 4.6), 0, R.m[1], uv); kutu("ogsMermer", F, F.l / 2, 0, F.l, 0.22, 0, 0.05, R.m[3]); }
    // Mermer seki ve basamağı
    const u0 = SOL - 0.6, u1 = SAG + 1.2; Y("Yol").duz([Q(u0, -0.1), Q(u0, TER), Q(u1, TER), Q(u1, -0.1)].reverse(), null, g + 0.005, [1, 1, 1], 4); const n = 12, w = (u1 - u0) / n; for (let i = 0; i < n; i++) for (const [d, h] of [[TER - 0.17, 0.02], [TER + 0.2, -0.24]]) kutu("ogsMermer", M, u0 + (i + 0.5) * w, -0.75, w - 0.01, h + 0.75, d - 0.17, d + 0.2, kar(sec(R.m), 0.9));
    // Sebilin önündeki alçak demir korkuluk
    const D = [[SOL - 0.4, 2.6], [-1.3, 2.6], [-1.3, 1.35]]; for (let i = 1; i < 3; i++) { const [a, b] = [D[i - 1], D[i]], l = Math.hypot(b[0] - a[0], b[1] - a[1]), m = Math.round(l / (cep ? 0.26 : 0.13)), p = (t, h) => M(a[0] + (b[0] - a[0]) * t, h, a[1] + (b[1] - a[1]) * t); for (const h of [0.12, 0.98]) cubuk(S, "ogsDemir", p(0, h), p(1, h), 0.018, R.cit, 6); for (let j = 0; j <= m; j++) cubuk(S, "ogsDemir", p(j / m, 0), p(j / m, j % 12 ? 0.98 : 1.06), j % 12 ? 0.008 : 0.022, R.cit, 5); }
  }
  o.yap = () => { const bos = (x, y) => { const [u, d] = M.ters(x, y); return u > -14 && u < 15 && d > -6 && d < 18; }; aralikAc(S, o, bos); ayikla(S, o, (x, y) => !bos(x, y)); sebil(); govde(); cesme(); sacak(); cevre(); const X = { P: (a, b) => Q(a, b), ab: (x, y) => M.ters(x, y), g }; komsu(S, X, [-7, 1.5, -25, -12], 0, 13.6, { yuz: "apartman", renk: renk("#eceae4"), ku: 1 }); komsu(S, X, [1.5, 9.5, -24, -11.5], 0, 11.8, { yuz: "apartman", renk: renk("#c9b79c"), ku: 2 }); cevreEk(S, X, { agac: [["cinar", SOL - 4.6, 0.6, 1.25], ["cinar", SOL - 7, 5, 1.1], ["ihlamur", SAG + 7, -5, 1.15]] }); };
  return o;
}
