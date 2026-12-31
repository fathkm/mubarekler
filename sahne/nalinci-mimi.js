// NALINCI MİMİ DEDE TÜRBESİ (Üsküplü Caddesi, Unkapanı): kesme küfeki cephe, solda kaş kemerli mermer çeşme, ortada mermer söveli lokmalı pencere, üstünde sivri kemerli küçük pencere; sağda sıvalı duvar içinde kemerli demir kapı.
// Dayanak: Commons'taki iki serbest fotoğraf (Ali Osman Dilekoğlu: onarım öncesi; Bjelica: onarım sonrası). Onarımdan sonraki hâli çizildi. Ölçüler iki fotoğrafın ortak kamera çözümünden, yer ve yön haritadaki sınırdan.
// Tahminler: kubbe ve kasnak (sokaktan görünmüyor, kayıttaki tarife göre), arka ve sol yüz, avlu. Kitabe harf harf doğrulanamadığı için yeri boş çerçeveli bırakıldı. İçi fotoğrafsız olduğundan yapılmadı.
// Yerel eksen: a cepheye bakanın sağına (kuzeybatı), b sokağa (kuzeydoğu), h yukarı; (0, 0) cephenin sol dibi.
import { yum } from "./bursa-ortak.js";
import { cubuk } from "./hudayi.js";
import { kar, PI, profil, aralikAc } from "./cimcime-ortak.js";
import { dik, eskime, silmeCok, kubbe } from "./surici-orgu.js";
import { egik, kiremit } from "./ahmed-gazi-becin-ortak.js";
import { eksen, sahneO, bosalt, takimla, cimen } from "./sahabe-ortak.js";
import { D4, ahsapYuz } from "./vezir-ortak.js";
import { Mt, T_ } from "./bursevi-hayrani-doku.js";
import { renk } from "./yapi.js";
import { ters, basikF, basikN, kemerYuz, siraOr, asinmaT, saydam, topuzlu, eMalzeme, levhaM, cakilT, dalLevhaT, doseme, izSer, yerM } from "./bulut-e-ortak.js";
import { yasli } from "./bulut-c-yas.js";
import { tuval, rasgele } from "./dokular.js";

// Tane, liken ve yağmur izi: fotoğraftaki yıpranmaya göre, ek doku belleği istemeden
const YAS = { nmTas: { tane: 0.5, liken: 0.4, iz: 0.22, lk: [0.33, 0.32, 0.28] }, nmDuz: { tane: 0.35, liken: 0.2, iz: 0.4, lk: [0.33, 0.32, 0.28] }, nmMermer: { tane: 0.3, liken: 0.18, iz: 0.3, lk: [0.33, 0.32, 0.28] } };

const AZ = 30.4, EN = 5.05, BOY = -5.2, HC = 4.99, KS = 7.3; // cephe eni, arka yüz, silme altı, kapı duvarının ucu
const R = {
  tas: T_(["#dfd3ba", "#d9cdb5", "#e4d8bf", "#d2c7b0", "#dcd1ba", "#e1d4b8"]), yan: T_(["#f0dfb4", "#e6d5aa", "#f5e6c0"]), harc: renk("#b9ae98"), silme: renk("#b5ae9f"), kursun: renk("#a9b2bb"), kursunK: renk("#3f4247"),
  mermer: T_(["#f6e9d0", "#efe1c7", "#fbf0d9"]), demir: renk("#1d3a36"), ahsap: renk("#8a5a33"), kapi: renk("#6b3417"), siva: renk("#fbf0dc"), kiremit: T_(["#765040", "#665042", "#8a604c", "#5a453a"]),
  moloz: T_(["#cfc2ab", "#bfb29c", "#dcd0ba", "#b0a490", "#c9b8a2"]), tugla: T_(["#8a5a4e", "#7c5046", "#97665a"]), duvHarc: renk("#a98573"), ev: renk("#e9d9a0"), evCer: renk("#e9e4d6"), koyu: renk("#57585a"), sacak: renk("#232529"), kaldirim: T_(["#9b9a97", "#8f8e8b"]), ot: T_(["#5f7a38", "#748c45", "#4e672f"])
};
// Okunamayan kitâbenin yeri: koyu zemin, üç bölmeli ince yaldız çerçeve; içi boş
const bosKitabeT = () => { const [c, x] = tuval(1024, 160), r = rasgele(1598); x.fillStyle = "#232a22"; x.fillRect(0, 0, 1024, 160); for (let i = 0; i < 900; i++) { x.fillStyle = r() < 0.5 ? "rgba(0,0,0,.16)" : "rgba(150,150,120,.08)"; x.fillRect(r() * 1024, r() * 160, 2 + r() * 14, 1 + r() * 3); } x.strokeStyle = "#b08e3c"; x.lineWidth = 7; x.strokeRect(9, 9, 1006, 142); x.lineWidth = 3; for (let i = 0; i < 3; i++) x.strokeRect(24 + i * 327, 24, 322, 112); return c; };
const nmMalzeme = (cep) => eMalzeme("nm", cep, 1592, (Y) => ({ nmYarik: saydam(asinmaT(1593, { n: 420, kuv: 1.9 })), nmCakil: yerM(Y(cakilT())), nmKitabe: levhaM(bosKitabeT(), cep, { roughness: 0.9 }), nmIcAy: Mt({ color: "#c9b27c", roughness: 1, emissive: "#6b5a34", emissiveIntensity: 0.35 }), nmCamY: Mt({ color: "#4a5560", roughness: 0.12, metalness: 0.25 }) }));

export function nalinciMimi(S) {
  const X = eksen(S, [6.1, 2.3], AZ, [13, 11], 0.05), { P, ab, W, g, hat, pol, Q, n: n0, t: t0 } = X, cep = !!S.cep;
  const o = sahneO(S, X, {
    yari: 5, tepe: 7.4, icMalzeme: () => yasli(nmMalzeme(S.cep), YAS), icKat: g, merkez: P(2.6, -2.4), hedefKay: [t0[0] * 0.7 + n0[0] * 2.2, t0[1] * 0.7 + n0[1] * 2.2], bakisAyar: { u: 0.2, e: 0.02, d: 9.2, dik: { s: 0.1, e: 0.05, d: 14 } }, yayDar: [-8, 8], vakit: "sabah",
    serbest: (x, y) => { const [a, b] = ab(x, y); if (b > -7 && b < 0.4 && a > -13 && a < 14) return false; if (b >= 0.4 && b < 9 && a > -9 && a < 11) return true; return undefined; },
    dolu: [Q(0, EN, BOY, 0), Q(EN, KS, -0.4, 0), Q(-9, 0, -0.5, 0)], sil: (b) => { const [a, c] = ab(...b.m); return (a > -2 && a < 18 && c > -9 && c < 2) || (a < -4 && a > -15 && c < 0 && c > -14 && Math.hypot(b.m[0] - 11.6, b.m[1] + 12) < 3); },
    alan: [["tasZ", Q(-10, 11, 0, 8)]], yuru: [...P(4.5, 7), ...P(2.6, 0.9)]
  });
  o.ziyaret = () => [
    { yol: [W(4.6, 8.2, 1.7), W(3.2, 7.2, 1.65)], bak: W(2.7, 0, 2.55), ad: "Nalıncı Mimi Dede Türbesi", yazi: "Unkapanı’nda, Üsküplü Caddesi üzerindedir. Kesme küfeki taşından küçük bir yapıdır. Fatih Belediyesi’nin onarımından sonraki hâliyle çizildi. Kubbesi ile arka ve sol yüzü fotoğraflarda görünmediği için yaklaşıktır." },
    { yol: [W(3.6, 5, 1.65), W(2.9, 3.3, 1.65)], bak: W(2.52, 0, 2.6), ad: "Pencere ve kitabe", yazi: "Sokağa bakan pencerenin üstünde 1001 (1592-93) tarihli, dokuz beyitlik kitabe vardır; şairi Âsârî’dir. Yazı harf harf doğrulanamadığı için burada yeri boş bırakıldı. Kitabe, türbeyi Haseki Sultan’ın yaptırdığını anlatır." },
    { yol: [W(1.9, 3.6, 1.65), W(1.1, 2.7, 1.6)], bak: W(0.76, 0, 1.35), ad: "Çeşme", yazi: "Cephenin sol ucunda mermerden, kaş kemerli bir çeşme durur. Çeşme de türbeyle birlikte onarılmıştır." },
    { yol: [W(4.6, 3, 1.65), W(5.95, 1.7, 1.6)], bak: W(5.35, -1.9, 1.25), ad: "Avlu kapısı", yazi: "Kemerli demir kapının ardında türbenin yan yüzündeki ahşap giriş kapısı görünür. İçinin serbest lisanslı fotoğrafı bulunamadığı için ziyaret burada biter. Burada bir Fâtiha okunur." }
  ];
  o.insan = () => [];
  takimla(S, "nm", o, R.tas, R.harc, 1592); const { r, T_: T } = o, { Y, sec, pano, yanlar, kutu } = T, mer = (k = 1) => kar(sec(R.mermer), k * (0.97 + r() * 0.05));
  const HK = [-0.3, 0.1, 0.42, 0.74, 1.06, 1.39, 1.71, 2.04, 2.41, 2.53, 2.81, 3.02, 3.34, 3.68, 4.0, 4.32, 4.66, HC], ton = eskime(r, { H: HC, ak: 0.34, nem: 0.22, leke: 0.12, akH: 1.6, nemH: 0.8 });
  const or = (M, u0, u1, del = [], ek = {}) => siraOr(T, R.tas, R.harc, M, u0, u1, HK, del, { ton, ...ek });

  /* ---------- Sokak cephesi ---------- */
  const CX = 0.76, PX = 2.52, UX = 2.56;
  function cephe() {
    const M = hat([0, 0], [EN, 0]), uf = basikF(0.58, 0.39, 3.93, UX);
    or(M, 0, EN, [dik(CX, 0.77, -0.3, 2.41), dik(PX, 0.9, 0.1, 2.41), dik(PX, 0.93, 2.53, 2.81), dik(UX, 0.79, 3.02, 4.66)]);
    izSer(T, "nmIz", M, 0, EN, 2.9, HC, { w: 6.3, k: 1 }); for (const [a, b, c, d] of [[0, EN, 2.83, HC], [0, 1.6, 2.42, 2.83], [3.46, EN, 0, 2.83]]) for (const [u0, u1] of c > 2.8 ? [[a, 1.76], [3.36, b]] : [[a, b]]) pano("nmYarik", M, D4(u0, u1, c, d), 0.008, [1, 1, 1], (u, h) => [u / 2.1, h / 2.1]); izSer(T, "nmNem", M, 3.45, EN, 0, 1.1, { w: 5, kay: 1 });
    // Üst pencere: sivri kemerli boşluk, çevresinde ince kemer çizgisi, demir parmaklık, ardında ahşap doğrama
    const N = basikN(0.58, 0.39, 3.93, 28, UX), N2 = basikN(0.75, 0.64, 3.93, 28, UX), yol = [[UX - 0.58, 3.02], ...N, [UX + 0.58, 3.02]]; kemerYuz(T, "nmTas", M, UX - 0.79, UX + 0.79, 3.02, 4.66, yol, { f: uf, x: UX, w: 0.58, H: [3.34, 3.68, 4.0], c: kar(R.tas[0], 0.97), derz: kar(R.harc, 0.85) }); yanlar("nmTas", M, yol, 0.002, -0.42, kar(R.tas[3], 0.8)); kutu("nmDuz", M, UX, 2.97, 1.2, 0.05, -0.42, 0.012, kar(R.tas[0], 0.92));
    profil(Y("Duz"), M, N2, [[-0.022, 0.003, 0.72], [-0.012, 0.014, 0.9], [0.012, 0.014, 1.05], [0.022, 0.003, 0.68]], kar(R.tas[0], 0.92));
    { const z = -0.32, F = [[UX - 0.58, 3.02], [UX + 0.58, 3.02], ...N.slice().reverse()]; pano("nmCamY", M, F, z - 0.03, [1, 1, 1]); const a = kar(R.ahsap, 1.05); for (const [u, w] of [[-0.55, 0.07], [0.55, 0.07], [0, 0.09]]) kutu("nmAhsap", M, UX + u, 3.02, w, u ? 0.95 : 1.28, z - 0.02, z + 0.03, a); for (const [h, b] of [[3.02, 0.08], [3.82, 0.08]]) kutu("nmAhsap", M, UX, h, 1.14, b, z - 0.02, z + 0.035, a); for (const s of [-1, 1]) cubuk(S, "nmAhsap", M(UX, 3.9, z + 0.01), M(UX + s * 0.4, 4.2, z + 0.01), 0.026, a, 4); profil(Y("Ahsap"), M, N, [[0, z + 0.03], [-0.06, z + 0.03], [-0.06, z, 0.7]], a); }
    topuzlu(S, "nmBoya", M, UX - 0.58, UX + 0.58, 3.02, 4.33, -0.1, R.demir, { a: 0.165, b: 0.165, q: 0.0085, k: 0.015, ust: uf });
    // Kitabe yeri: koyu zemin üstünde yaldızlı dal; altında ince silme
    pano("nmKitabe", M, D4(PX - 0.92, PX + 0.92, 2.535, 2.805), 0.026, [1, 1, 1], (u, h) => [(u - PX + 0.92) / 1.84, (h - 2.535) / 0.27]); kutu("nmDuz", M, PX, 2.53, 1.86, 0.28, -0.1, 0.02, R.tas[1]);
    pencere(M); cesme(M);
  }
  function pencere(M) {
    const x = PX, w = 0.655, a = 0.36, b = 2.25, sv = 0.245, dz = "nmMermer"; for (const e of [-1, 1]) { kutu(dz, M, x + e * (w + sv / 2), 0.12, sv, 2.33, -0.34, 0.05, mer()); kutu(dz, M, x + e * (w + sv - 0.035), 0.12, 0.07, 2.33, 0, 0.085, mer(1.02)); kutu(dz, M, x + e * (w + 0.035), a, 0.045, b - a, 0, 0.066, mer(0.96)); }
    kutu(dz, M, x, b, 2 * w, 0.2, -0.34, 0.05, mer()); kutu(dz, M, x, 2.38, 2 * (w + sv), 0.07, 0, 0.085, mer(1.02)); kutu(dz, M, x, b, 2 * w + 0.12, 0.045, 0, 0.066, mer(0.95)); kutu(dz, M, x, 0.12, 2 * w, a - 0.12, -0.34, 0.05, mer(0.97)); kutu(dz, M, x, 0.04, 2 * (w + sv) + 0.02, 0.09, -0.1, 0.07, mer(0.9)); izSer(T, "nmNem", M, x - w - sv, x + w + sv, 0.05, 0.75, { d: 0.088, w: 4.1 });
    topuzlu(S, "nmBoya", M, x - w + 0.03, x + w - 0.03, a, b, -0.05, R.demir, { a: 0.18, b: 0.145, q: 0.012, k: 0.025 });
    // Ahşap doğrama ve camın ardında aydınlık duvar
    const z = -0.3, c = R.ahsap; pano("nmIcAy", M, D4(x - w, x + w, a, b), -1.6, [1, 1, 1]); pano("nmCamY", M, D4(x - w, x - w * 0.42, a, b), z - 0.03, [0.9, 0.9, 0.9]); pano("nmCamY", M, D4(x + w * 0.5, x + w, a, b), z - 0.03, [0.9, 0.9, 0.9]); for (const u of [-w + 0.04, -w * 0.42, 0.02, w * 0.5, w - 0.04]) kutu("nmAhsap", M, x + u, a, 0.075, b - a, z - 0.03, z + 0.03, kar(c, 0.95 + r() * 0.12)); for (const h of [a, a + 0.62, a + 1.24, b - 0.08]) kutu("nmAhsap", M, x, h, 2 * w, 0.075, z - 0.03, z + 0.025, c); for (const [u0, u1] of [[x - w, x - w], [x + w, x + w]]) for (const y of [[a, b]]) S.b("nmKara").dort(M(u0, y[0], z), M(u1, y[0], -1.6), M(u1, y[1], -1.6), M(u0, y[1], z), [0, 0, 1, 0, 1, 1, 0, 1], [0.5, 0.45, 0.4]);
  }
  // Kaş kemerli çeşme: çerçeve, geride ayna taşı, altta tekne
  function cesme(M) {
    const x = CX, w = 0.44, H = 2.41, dz = "nmMermer", K = [[x - w, 0.02], [x - w, 1.62]]; for (let i = 1; i <= 6; i++) { const f = (i / 6) * PI / 2; K.push([x - w + 0.21 * (1 - Math.cos(f)), 1.62 + 0.2 * Math.sin(f)]); } K.push([x - 0.17, 1.825]); for (let i = 0; i <= 6; i++) { const k = i / 6; K.push([x - 0.155 * (1 - k ** 0.62), 1.845 + 0.17 * k ** 1.5]); } const yol = [...K, ...K.slice(0, -1).map(([u, h]) => [2 * x - u, h]).reverse()];
    pano(dz, M, D4(0, 1.53, 0, H), 0.02, R.mermer[1], undefined, [yol]); yanlar(dz, M, yol, 0.02, -0.2, kar(R.mermer[1], 0.72)); pano(dz, M, D4(x - w - 0.02, x + w + 0.02, 0, 2.05), -0.2, kar(R.mermer[1], 0.88)); profil(Y("Mermer"), M, yol, [[0.005, 0.02, 0.7], [0.012, 0.045], [0.035, 0.045, 1.05], [0.05, 0.022, 0.75]], R.mermer[2]);
    for (const e of [-1, 1]) { kutu(dz, M, x + e * 0.72, 0, 0.09, H, 0, 0.055, mer()); kutu(dz, M, x + e * 0.62, 0, 0.035, 1.55, 0, 0.04, mer(0.95)); } kutu(dz, M, x, H - 0.07, 1.56, 0.09, -0.02, 0.09, mer(1.03)); kutu(dz, M, x, H - 0.13, 1.5, 0.06, 0, 0.055, mer(0.93)); kutu(dz, M, x, 2.07, 1.36, 0.02, 0, 0.032, mer(0.9)); kutu(dz, M, x, 2.24, 1.36, 0.02, 0, 0.032, mer(0.9));
    kutu(dz, M, x, 0.42, 2 * w - 0.02, 0.46, -0.2, -0.12, mer(1.02)); S.torna("nmBoya", M(x, 0, -0.1).slice(0, 2), [[0.005, g + 0.68], [0.025, g + 0.7], [0.005, g + 0.72]], 8, [0.35, 0.33, 0.28]);
    // Tekne ve altındaki taş basamak
    kutu(dz, M, x, 0.26, 1.12, 0.06, -0.15, 0.42, mer(0.9)); kutu(dz, M, x, 0.32, 1.12, 0.17, 0.35, 0.42, mer()); for (const e of [-1, 1]) kutu(dz, M, x + e * 0.525, 0.32, 0.07, 0.17, -0.02, 0.35, mer()); kutu("nmDuz", M, x, -0.1, 1.3, 0.36, -0.1, 0.5, kar(R.tas[3], 0.85)); izSer(T, "nmNem", M, 0, 1.53, 0, 1.0, { d: 0.05, w: 4 });
  }
  /* ---------- Gövde: yan yüzler, silme, dam, kubbe ---------- */
  function govde() {
    const YS = hat([EN, 0], [EN, BOY]), YA = hat([EN, BOY], [0, BOY]), YL = hat([0, BOY], [0, 0]), k0 = 1.95, kw = 0.42, kh = 1.72;
    or(YS, 0, YS.l, [dik(k0, kw + 0.2, 0, kh + 0.2)], { K: R.yan, ton: eskime(r, { H: HC, ak: 0.12, nem: 0.1, leke: 0.1 }) }); or(YA, 0, YA.l, [], { ince: false, en: [0.8, 1.3] }); or(YL, 0, YL.l, [], { ince: false, en: [0.8, 1.3] });
    // Yan yüzdeki giriş: mermer söve, ahşap kapı
    for (const e of [-1, 1]) kutu("nmMermer", YS, k0 + e * (kw + 0.1), 0, 0.2, kh + 0.2, -0.25, 0.04, mer()); kutu("nmMermer", YS, k0, kh, 2 * kw, 0.2, -0.25, 0.04, mer()); kutu("nmMermer", YS, k0, kh + 0.15, 1.28, 0.07, 0, 0.08, mer()); pano("nmAhsap", YS, D4(k0 - kw, k0 + kw, 0, kh), -0.14, R.kapi); for (const e of [-1, 1]) for (const [h, b] of [[0.14, 0.5], [0.76, 0.32], [1.2, 0.4]]) { kutu("nmAhsap", YS, k0 + e * kw * 0.5, h, kw * 0.7, b, -0.14, -0.115, kar(R.kapi, 0.82)); kutu("nmAhsap", YS, k0 + e * kw * 0.5, h + 0.04, kw * 0.7 - 0.08, b - 0.08, -0.12, -0.1, kar(R.kapi, 1.12)); } kutu("nmDuz", YS, k0, -0.15, 1.4, 0.16, 0, 0.35, R.tas[2]);
    const p = ters(Q(0, EN, BOY, 0)); silmeCok(Y("Duz"), p, g, [[0, HC - 0.02, 0.85], [0.015, HC, 0.95], [0.03, HC + 0.04, 0.95], [0.08, HC + 0.11, 1], [0.11, HC + 0.14, 1.05], [0.11, HC + 0.19, 1.05]], R.silme); silmeCok(Y("Kursun"), p, g, [[0.1, HC + 0.185, 0.6], [0.19, HC + 0.185, 0.7], [0.2, HC + 0.25, 1], [0.12, HC + 0.28, 1.5]], R.kursunK);
    // Kurşun dam kasnağa doğru yükselir; sekizgen kasnak ve kubbe (yaklaşık)
    const c = P(EN / 2, BOY / 2), H1 = HC + 0.27; silmeCok(Y("Kursun"), p, g, [[0.12, H1], [-0.75, H1 + 0.26]], kar(R.kursun, 0.8), kar(R.kursun, 0.8)); const sek = (q) => Array.from({ length: 8 }, (_, i) => { const f = ((i + 0.5) / 8) * 2 * PI, k = q / Math.cos(PI / 8); return [c[0] + n0[0] * Math.cos(f) * k - t0[0] * Math.sin(f) * k, c[1] + n0[1] * Math.cos(f) * k - t0[1] * Math.sin(f) * k]; }); const S8 = sek(1.9); { const e = ters(S8); silmeCok(Y("Duz"), e, g, [[0, H1], [0, 5.62], [0.05, 5.64], [0.1, 5.7]], R.tas[2]); silmeCok(Y("Kursun"), e, g, [[0.1, 5.69], [0.14, 5.69], [0.14, 5.75], [-0.1, 5.81]], R.kursunK, kar(R.kursun, 0.8)); }
    kubbe(S, "nmKursun", c, g + 5.76, 1.84, 0.95, 20, R.kursun, { ara: 1 }); S.torna("nmBoya", c, [[0.09, 7.15], [0.03, 7.2], [0.07, 7.27], [0.025, 7.33], [0.045, 7.39], [0.012, 7.45], [0.008, 7.62]].map(([a, h]) => [a, g + h - 0.46]), 12, renk("#9a7a34"));
  }
  /* ---------- Sağdaki sıvalı duvar ve demir kapı ---------- */
  function kapi() {
    const M = hat([EN, -0.02], [KS, -0.02]), L = M.l, x = 0.88, w = 0.61, a = 0.12, y = 2.5, H = 0.3, ty = 3.49, yay = Array.from({ length: 21 }, (_, i) => { const s = (i / 20) * 2 - 1, q = (w * w + H * H) / (2 * H); return [x + s * w, y + Math.sqrt(q * q - s * s * w * w) - q + H]; }), yol = [[x - w, 0], ...yay, [x + w, 0]], cs = R.siva;
    pano("nmSiva", M, D4(0, L, -0.1, ty), 0, cs, undefined, [yol]); yanlar("nmSiva", M, yol, 0, -0.38, kar(cs, 0.94)); const E = hat([KS, -0.02], [KS, -0.4]); pano("nmSiva", E, D4(0, E.l, -0.1, ty), 0, cs); const A = hat([KS, -0.4], [EN, -0.4]); pano("nmSiva", A, D4(0, L, -0.1, ty), 0, kar(cs, 0.95), undefined, [yol.map(([u, h]) => [L - u, h])]);
    kutu("nmMermer", M, x, -0.12, 2 * w + 0.14, 0.24, -0.5, 0.06, kar(R.mermer[1], 0.92)); kutu("nmSiva", M, L / 2, ty - 0.02, L + 0.04, 0.1, -0.42, 0.04, cs);
    // Oluklu kiremit harpuşta: sokağa eğimli
    { const mk = egik(M(0.02, ty + 0.06, 0.16), M(L + 0.06, ty + 0.06, 0.16), M(L / 2 + 0.04, ty + 0.24, -0.19)), l = mk.l / 2; kiremit(Y("Kiremit"), mk, mk.L, () => l, r, (z) => kar(sec(R.kiremit, z), 0.85 + z() * 0.3), { en: 0.24, boy: 0.42, q: 0.07, k: 7 }); const m2 = egik(M(L + 0.06, ty + 0.06, -0.54), M(0.02, ty + 0.06, -0.54), M(L / 2 + 0.04, ty + 0.24, -0.19)); kiremit(Y("Kiremit"), m2, m2.L, () => l, r, (z) => kar(sec(R.kiremit, z), 0.85 + z() * 0.3), { en: 0.24, boy: 0.42, q: 0.07, k: 5 }); }
    // Demir kanat
    const z = -0.3, ust = (u) => { const s = Math.min(1, Math.abs(u - x) / w), q = (w * w + H * H) / (2 * H); return y + Math.sqrt(q * q - s * s * w * w) - q + H - 0.03; }; topuzlu(S, "nmBoya", M, x - w + 0.03, x + w - 0.03, a, y + H - 0.02, z, R.demir, { a: 0.165, b: 0.175, q: 0.0125, k: 0.032, ust }); profil(Y("Boya"), M, [[x - w + 0.045, a], ...yay.map(([u, h]) => [x + (u - x) * 0.93, h - 0.045]), [x + w - 0.045, a]], [[0.03, z - 0.025, 0.7], [0.03, z + 0.025], [-0.03, z + 0.025], [-0.03, z - 0.025, 0.7]], R.demir); kutu("nmBoya", M, x, a, 2 * w - 0.04, 0.06, z - 0.02, z + 0.025, R.demir);
    // Avlu (yaklaşık): açık renk zemin, karşı duvar
    const av = hat([EN, -5.2], [KS, -5.2]), sy = hat([KS, -5.2], [KS, -0.4]); void sy; pano("nmSiva", av, D4(0, L, 0, 2.9), 0, kar(cs, 0.9)); const ic = hat([KS, -0.4], [KS, -5.2]); pano("nmSiva", ic, D4(0, ic.l, 0, 2.9), 0.0, kar(cs, 0.95)); doseme(Y("Duz"), W, EN, KS, -5.2, 0, 0.02, 4, kar(R.tas[2], 1.02));
  }
  /* ---------- Soldaki moloz duvar ve ardındaki sarı ahşap ev ---------- */
  function sol() {
    const M = hat([-8.2, -0.12], [0, -0.12]), H = 3.05, tn = eskime(r, { H, ak: 0.24, nem: 0.25, leke: 0.14, akH: 1 }); T.moloz(M, -0.1, H, 0, M.l, R.moloz, R.duvHarc, { boy: cep ? [0.2, 0.3] : [0.13, 0.22], en: cep ? [0.3, 0.6] : [0.14, 0.46], ton: tn });
    // Aralarda düzensiz tuğla parçaları
    for (let i = 0; i < (cep ? 90 : 240); i++) { const j = (r() * 7) | 0, u = r() * (M.l - 0.4), h = 0.35 + j * 0.4 + (r() - 0.5) * 0.05, w = 0.12 + r() * 0.24; kutu("nmTugla", M, u + w / 2, h, w, 0.035, 0, 0.02 + r() * 0.012, kar(sec(R.tugla), 0.85 + r() * 0.3)); }
    izSer(T, "nmIz", M, 0, M.l, 1.6, H, { d: 0.02, w: 5 });
    for (const [z0, z1, kk] of [[0.12, -0.22, 6], [-0.56, -0.22, 4]]) { const s = z0 > 0 ? 1 : -1, a = M(s > 0 ? 0 : M.l, H, z0), b = M(s > 0 ? M.l : 0, H, z0), m = egik(a, b, M(M.l / 2, H + 0.2, z1)); kiremit(Y("Kiremit"), m, m.L, () => m.l / 2, r, (z) => kar(sec(R.kiremit, z), 0.9 + z() * 0.35), { en: 0.22, boy: 0.4, q: 0.06, k: kk }); }
    pano("nmDuz", hat([0, -0.52], [-8.2, -0.52]), D4(0, 8.2, 0, H), 0, R.moloz[0]);
    // Ev: haritadaki sınır, iki kat; ayrıntıları yaklaşık
    const e = [[3.9, -10.5], [11.2, -19.8], [19.4, -13.7], [12.1, -4.2]].map((q) => ab(...q)), H0 = 2.9, H1 = 6.4, pn = (l, m) => Array.from({ length: m }, (_, i) => [(l * (i + 0.5)) / m, 4.0, 0.85, 1.55]); e.forEach((q, i) => { const Z = hat(q, e[(i + 1) % 4]); pano("nmSiva", Z, D4(0, Z.l, -1, H0), 0, kar(R.ev, 0.8)); ahsapYuz(S, T, "nm", Z, 0, Z.l, H0, H1, pn(Z.l, i % 2 ? 4 : 5), { c: R.ev, cer: R.evCer, sira: 0.24 }); });
    const pe = ters(pol(e)), yon = pe; silmeCok(Y("Duz"), yon, g, [[0, H1 - 0.12], [0.1, H1], [0.5, H1 + 0.02, 0.85], [0.52, H1 + 0.16]], R.evCer); silmeCok(Y("Kiremit"), yon, g, [[0.55, H1 + 0.16], [-3.4, H1 + 1.7]], R.kiremit[0], R.kiremit[0]);
  }
  // Sağdaki koyu renkli yeni yapı: yeri haritadan, biçimi fotoğraftaki kadarıyla
  function sag() {
    const e = [[KS + 0.35, 0.05], [KS + 9, 0.05], [KS + 9, -7], [KS + 0.35, -7]], H = 5.6, c = R.koyu;
    for (const [q, w, cam] of [[e[0], e[1], 1], [e[1], e[2], 0], [e[2], e[3], 0], [e[3], e[0], 0]]) { const Z = hat(q, w); pano("nmSiva", Z, D4(0, Z.l, -0.6, H), 0, c); if (cam) for (const u of [1.5, 3.7, 5.9]) for (const h of [0.95, 3.35]) { pano("nmCamY", Z, D4(u, u + 1.35, h, h + 1.6), 0.01, [1, 1, 1]); kutu("nmBoya", Z, u + 0.675, h - 0.06, 1.47, 0.06, 0, 0.05, R.sacak); kutu("nmBoya", Z, u + 0.675, h + 1.6, 1.47, 0.06, 0, 0.05, R.sacak); for (const k of [0, 0.675, 1.35]) kutu("nmBoya", Z, u + k, h, 0.06, 1.6, 0, 0.05, R.sacak); } }
    const p = ters(pol(e)); silmeCok(Y("Boya"), p, g, [[0, H - 0.4], [0.5, H - 0.12, 0.8], [0.6, H - 0.12], [0.6, H + 0.12, 1.1]], R.sacak); silmeCok(Y("Kursun"), p, g, [[0.62, H + 0.12], [-3.3, H + 1.3]], R.kursunK, R.kursunK);
  }
  function sokak() {
    doseme(Y("Cakil"), W, -8.5, 10.5, 0, 0.95, 0.03, 2, [1.06, 0.99, 0.87]); for (let i = 0; i < 19; i++) S.kutu("nmDuz", P(-8 + i, 1.0), t0, g - 0.15, 0.99, 0.12, 0.19, kar(sec(R.kaldirim), 0.95 + r() * 0.1)); doseme(Y("Asfalt"), W, -10, 11, 1.06, 8, (a, b) => 0.0 - 0.03 * yum(6, 8, b), 4, [1.15, 1.03, 0.86], 7);
    cimen(S, "nmOt", W, 60, (z) => [z() * 13 - 8, 0.03 + z() * 0.05, 0.03], r, R.ot, [0.04, 0.12]);
    // Kapının sağındaki kırmızı başlıklı tanıtım levhası (yazısı boş), pencere önündeki sarı engel ve iki turuncu duba
    const F = hat([KS - 0.62, 0.34], [KS + 0.14, 0.34]), KR = renk("#8f1220"), TR = renk("#e2571e"), SA = renk("#a8842f"); kutu("nmBoya", F, 0.38, 0.02, 0.76, 2.06, -0.05, 0, renk("#e9e7e2")); for (const [h, H] of [[0.02, 0.42], [1.74, 0.34]]) kutu("nmBoya", F, 0.38, h, 0.765, H, -0.052, 0.004, KR);
    const n = cep ? 6 : 12; for (const a of [-0.0, 3.55]) S.torna("nmBoya", P(a + 0.35, 0.72), [[0.15, g], [0.15, g + 0.04], [0.085, g + 0.05], [0.06, g + 0.42], [0.045, g + 0.55], [0.001, g + 0.555]], n, TR);
    const E = [[1.05, 0], [1.05, 0.3], [1.15, 0.42], [2.55, 0.42], [2.65, 0.3], [2.65, 0]]; for (let i = 0; i < E.length - 1; i++) cubuk(S, "nmBoya", W(E[i][0], 0.62, E[i][1]), W(E[i + 1][0], 0.62, E[i + 1][1]), 0.05, SA, n);
  }
  o.yap = () => { const bos = (x, y) => { const [a, b] = ab(x, y); return a > -13 && a < 13 && b > -9 && b < 14; }; aralikAc(S, o, bos); bosalt(S, o, [[-13, 17, -9, 14]]); cephe(); govde(); kapi(); sol(); sag(); sokak(); };
  return o;
}
