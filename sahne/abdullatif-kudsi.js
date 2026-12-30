// ABDÜLLATÎF KUDSÎ TÜRBESİ (Zeyniler, Bursa): moloz taş ve tuğla sıralı kare gövde, sekizgen almaşık kasnak, kirpi saçak, kurşun kubbe; yanında camlı sac giriş odası.
// Dayanak: Commons'taki üç serbest fotoğraf. Gövde, kasnak, pencereler, giriş çıkıntısı ve istinat duvarı ilk iki karenin ortak kamera çözümünden ölçüldü.
// Tahmin: cephenin pusula yönü (iki sokağın açısından), arka yüz, giriş kemerinin camlı odanın ardında kalan altı, kubbenin tepesi, bahçenin arkası.
// Yerel eksen: tek pencereli ön yüz b = 0'da, gövde -b yönüne uzanır; giriş +a, mezarlık -a yanında. h = 0 mezarlık yanındaki toprak; sokak 4 m kadar aşağıdadır.
import { yum } from "./bursa-ortak.js";
import { cubuk } from "./hudayi.js";
import { kar, PI, aralikAc, yayN, yayF } from "./cimcime-ortak.js";
import { eksen, sahneO, bosalt, takimla } from "./sahabe-ortak.js";
import { duvarSil } from "./vezir-ortak.js";
import { orgu, kubbe, eskime } from "./surici-orgu.js";
import { Mt, T_ } from "./bursevi-hayrani-doku.js";
import { tuval, doku, rasgele } from "./dokular.js";
import { renk } from "./yapi.js";
import { aMalzeme, tasTugla, igneliAgac, surgunM } from "./bulut-a-ortak.js";
import { cimen, mizrakli, govdeCiz } from "./bulut-a-hazire.js";

const R = {
  tas: T_(["#8d8069", "#9b8b70", "#a69373", "#80776a", "#ad9068", "#77746a", "#94826a", "#83827a"]), tugla: T_(["#a96f55", "#a0654d", "#b27a5f", "#93593f", "#aa7459"]), harc: renk("#a38a6e"), kirmizi: renk("#a9745b"),
  kTas: T_(["#c6b690", "#b9a986", "#cfbf98", "#a39478", "#c2ae86"]), kTugla: T_(["#cb9478", "#c48a6e", "#d29d82", "#bd8268"]), kHarc: renk("#cbb48f"), kirpi: T_(["#a96a50", "#b4745a", "#9d6048"]),
  kursun: renk("#8f959c"), silme: renk("#8b8675"), mermer: renk("#cfc9bb"), ahsap: renk("#4a3b30"), demir: renk("#5a5d58"), alci: renk("#c9c3b4"), cam: renk("#3b3f42"), petek: renk("#85878a"),
  sac: renk("#84a399"), sacA: renk("#97b4a9"), perde: T_(["#b4b5b0", "#a8aaa7", "#bfbfb9"]), yesil: renk("#7fa294"), dTas: T_(["#a39684", "#b0a28c", "#94897a", "#b8a992", "#9c8e7d"]), dHarc: renk("#8f8271"), kapak: renk("#a5a197"), kapakM: renk("#b9bab8"),
  ot: T_(["#6d8f3a", "#83a548", "#577a30", "#93b256"]), toprak: renk("#6d5a48"), cim: renk("#66803e"), kabuk: renk("#8a7466"), igne: T_(["#33503a", "#2b4634", "#3d5c42", "#28402f"]), mezar: T_(["#a9a598", "#9b978b", "#b5b0a2"]), yaprak: T_(["#8a5a3c", "#a0704a", "#6f4a34"]), asfalt: renk("#8b8a88")
};
// Sedir kabuğu: boyuna çatlaklı ince pullar
const sedirT = () => { const n = 512, [c, x] = tuval(n), z = rasgele(1453); x.fillStyle = "#b8aaa0"; x.fillRect(0, 0, n, n); for (let i = 0; i < 9000; i++) { const X = z() * n, Y = z() * n, w = 1.5 + z() * 5, h = 8 + z() * 26, k = z(); x.fillStyle = k < 0.5 ? `rgba(62,50,46,${0.08 + z() * 0.2})` : `rgba(226,214,204,${0.05 + z() * 0.16})`; for (const a of [-n, 0]) for (const b of [-n, 0]) { x.beginPath(); x.moveTo(X + a + n, Y + b + n); x.lineTo(X + a + n + w, Y + b + n + h * 0.3); x.lineTo(X + a + n + w * 0.4, Y + b + n + h); x.lineTo(X + a + n - w * 0.5, Y + b + n + h * 0.6); x.fill(); } } return c; };
const C0 = [1.0, -0.5], W = 3.74, D = 8.4, H1 = 5.47, KA = 3.64, KB = 4.0, KM = -4.2, K0 = 5.98, K1 = 8.5, PX = 1.16, B0 = -2.2, B1 = -6.95;
const SUR = [[-0.25, 2.8], [3.1, 2.65], [4.6, 1.75], [5.8, 0.75], [6.7, -0.55], [7.1, -2]], HS = -2.25; // istinat duvarı ve üstü
const yolK = (a, b) => -3.6 + 0.06 * Math.min(0, a - 8) - (b > 2 ? 0.17 * Math.min(12, b - 2) : 0.125 * Math.max(-30, b - 2)); // sokak kotu

export function abdullatifKudsi(S) {
  const X = eksen(S, C0, 93, [9, 9], 2.7), { P, ab, W: V, g, hat, pol } = X, cep = !!S.cep;
  const icB = (a, b, p = 0) => a > -17 - p && a < 10 + p && b > -15 - p && b < 3 + p;
  const o = sahneO(S, X, {
    yari: 6, tepe: 20.5, vakit: "sabah", icKat: g, hedefKay: P(1.2, -2.5).map((v, i) => v - C0[i]), bakisAyar: { u: 0.42, e: 0.03, d: 17.5, dik: { s: 0.42, e: 0.03, d: 23 } }, yayDar: [-4, 4], yama: { m: P(-1, -4), y: 24 },
    icMalzeme: () => aMalzeme("kd", S.cep, 1452, () => ({ kdYap: Mt({ roughness: 0.85, side: 2 }), kdKabuk: Mt({ map: doku(sedirT(), { tam: true }), roughness: 1 }), ...surgunM("kd") })),
    yer: (x, y, h) => { const [a, b] = ab(x, y); if (icB(a, b, 0.2)) return g - 5; const d = Math.hypot(Math.max(0, -19 - a, a - 15), Math.max(0, -17 - b, b - 15)); const k = b > 2 || a > 9 ? yolK(a, b) : a < -16 ? (b < -5 ? 2.5 : 0) : 2.4; return g + k - 0.04 + (h - g - k + 0.04) * yum(0, 22, d); },
    serbest: (x, y) => { const [a, b] = ab(x, y); return icB(a, b, 0.5) ? a < -W - 0.4 && b > -4.3 && b < -0.8 : undefined; },
    dolu: [], sil: (q) => { const [a, b] = ab(...q.m); return a > -19 && a < 13 && b > -17 && b < 17; }, alan: [["yol", pol([[-20, 16], [15, 16], [15, 3.6], [-20, 3.6]])]], agac: [], yuru: [...P(4, 9), ...P(8, 7)]
  });
  const sy = (a, b, e = 1.65) => V(a, b, yolK(a, b) + e);
  o.ziyaret = () => [
    { yol: [sy(9, 13), sy(7, 10.5)], bak: V(0.6, -1.5, 3.2), ad: "Abdüllatîf Kudsî Türbesi", yazi: "Zeyniyye yolunu Bursa’ya getiren Şeyh Abdüllatîf Kudsî, 1384’te Kudüs’te doğdu, 1452’de Bursa’da vefat etti. Türbenin baktığı yön ve buradaki yeri yaklaşıktır." },
    { yol: [sy(3, 9), sy(0.6, 6.2)], bak: V(0, 0, 2.3), ad: "Taş ve tuğla örgü", yazi: "Gövde, moloz taş sıralarının arasına ince tuğla döşenerek örülmüştür. Pencerenin çevresini tuğladan geçmeli bir şerit dolanır, sivri kemerin altını zikzak dizilmiş tuğlalar doldurur." },
    { yol: [sy(10, 6), sy(9.5, 3.8)], bak: V(6.4, -3.6, 1.2), ad: "Giriş yanı", yazi: "Kapının önüne sonradan camlı, sac bir oda eklenmiştir. Ardındaki giriş fotoğraflarda görünmediği için yaklaşık çizildi. Duvardaki küçük levhanın yazısı okunmadığından yüzü boş bırakıldı." },
    { yol: [V(-13.5, -1.7, 1.75), V(-10.6, -1.35, 1.7)], bak: V(-W, -3.0, 3.2), ad: "Mezarlık yanı", yazi: "Bu yanda iki pencere, alçak bir duvar ve eski mezar taşları vardır. Zamanla büyüyen Zeynîler mezarlığından bugüne küçük bir bölüm kalmıştır." },
    { yol: [V(-7.6, -1.6, 1.7), V(-5.7, -2.3, 1.65)], bak: V(-W, -2.47, 1.6), ad: "Pencerenin önünde", yazi: "Türbede kendisinden sonra dergâhta şeyhlik yapan İbrâhim Karamânî, Hacı Halîfe ve Bolulu Çelebi de yatar. İçinin fotoğrafı bulunmadığından ziyaret pencerede biter. Burada bir Fâtiha okunur." }
  ];
  o.insan = () => [];
  takimla(S, "kd", o, R.tas, R.harc, 1452); const { r, T_: T } = o, { Y, sec, pano, kutu, yanlar } = T, yD = Y("Duz");
  const kutuY = (ad, a0, a1, b0, b1, h0, h1, c) => S.kutu(ad, P((a0 + a1) / 2, (b0 + b1) / 2), X.t, g + h0, a1 - a0, b1 - b0, h1 - h0, c, 0.6);
  const dik4 = (ad, M, u0, u1, h0, h1, d, c, d0 = -0.02) => { const Q = [[u0, h0], [u1, h0], [u1, h1], [u0, h1]]; pano("kd" + ad, M, Q, d, c); yanlar("kd" + ad, M, [...Q, Q[0]], d, d0, kar(c, 0.82)); };

  // Moloz sırası ile 1-3 tuğla sırası dönüşümlü; delik: {h0,h1,w}
  function moloz(M, u0, u1, h0, h1, delik, ton) {
    let h = h0; const B = (n) => { for (let i = 0; i < n && h < h1 - 0.01; i++) { const k = Math.min(0.05, h1 - h); orgu(Y("Tugla"), Y("Harc"), M, { u0, u1, h0: h, h1: h + k, boy: [1, 1.1], en: [0.16, 0.42], g: 0.008, kose: 0.01, oyn: 0.008, pah: 0.006, kal: [-0.004, 0.016], dip: -0.006, K: R.tugla, harc: R.harc, delik, ton, ara: 0.3, r }); h += k; } };
    while (h < h1 - 0.02) { const k = Math.min(0.1 + r() ** 1.5 * 0.17, h1 - h); orgu(Y("Tas"), Y("Harc"), M, { u0, u1, h0: h, h1: h + k, boy: [1, 1.1], en: [0.14, 0.62], g: 0.016, kose: 0.05, oyn: 0.016, pah: 0.016, kal: [-0.004, 0.028], dip: -0.008, K: R.tas, harc: R.harc, delik, ton, ara: 0.4, r, ince: !cep }); h += k; B(r() < 0.3 ? 1 : r() < 0.65 ? 2 : 3); }
  }
  // Tuğladan geçmeli şerit: iki kenar çizgisi arasında karşılıklı T'ler. s boyunca, t eninde
  function gecme(M, F, L, en, d) {
    const c = en / 7, C = (s0, s1, t0, t1) => { const Q = [F(s0, t0), F(s1, t0), F(s1, t1), F(s0, t1)], al = Q.reduce((t, p, i) => { const q = Q[(i + 1) % 4]; return t + p[0] * q[1] - q[0] * p[1]; }, 0); if (al < 0) Q.reverse(); const k = kar(sec(R.tugla), 0.88 + r() * 0.14); pano("kdTugla", M, Q, d + 0.014, k); if (!cep) yanlar("kdTugla", M, [...Q, Q[0]], d + 0.014, d - 0.004, kar(k, 0.7)); };
    const q = c * 0.16; for (const t of [0, 6]) for (let s = 0; s < L - 0.01; s += 0.3) C(s + 0.004, Math.min(L, s + 0.3) - 0.004, t * c + q * 0.4, (t + 1) * c - q * 0.4);
    const n = Math.max(1, Math.round(L / (8 * c))), k = L / (8 * n); for (let i = 0; i < n; i++) { const z = i * 8 * k; C(z, z + 5 * k, 1.9 * c, 2.95 * c); C(z + 2 * k, z + 3 * k, c, 2 * c + q * 0.4); C(z + 4 * k, Math.min(L, z + 8.6 * k), 4.05 * c, 5.1 * c); C(z + 5.8 * k, z + 6.8 * k, 5 * c - q * 0.4, 6 * c); }
  }
  // Çerçeveli pencere: x orta, w yarı en, ha denizlik, ye üzengi
  function pencere(M, x, w, ha, ye, zik) {
    const H = 0.72, G = 0.36, cw = 1.31, en = 0.27, h0 = ha - 0.03, h1 = ye + H + G + 0.5, ic = cw - en, I = yayN(w, H, ye, 0.42, 28, x), O = yayN(w + G, H + G + 0.03, ye, 0.42, 28, x), kr = kar(R.kirmizi, 0.92);
    const Oy = yayF(w + G, H + G + 0.03, ye, 0.42, x);
    // Zemin: açıklık boş
    pano("kdTugla", M, [[x - cw, h0], [x - w, h0], [x - w, ye], ...I.slice(1, -1), [x + w, ye], [x + w, h0], [x + cw, h0], [x + cw, h1], [x - cw, h1]], 0.004, kr); yanlar("kdTugla", M, [[x - cw, h0], [x + cw, h0], [x + cw, h1], [x - cw, h1], [x - cw, h0]], 0.006, -0.03, kar(kr, 0.8));
    { const z0 = kar(renk("#c0987c"), 0.95); for (const Q of [[x - cw, x - ic, h0, h1], [x + ic, x + cw, h0, h1], [x - ic, x + ic, h1 - en, h1]]) pano("kdTugla", M, [[Q[0], Q[2]], [Q[1], Q[2]], [Q[1], Q[3]], [Q[0], Q[3]]], 0.007, z0); } gecme(M, (s, t) => [x - cw + t, h0 + s], h1 - h0 - en, en, 0.004); gecme(M, (s, t) => [x + cw - t, h0 + s], h1 - h0 - en, en, 0.004); gecme(M, (s, t) => [x - cw + s, h1 - t], 2 * cw, en, 0.004);
    // Yan taşlar, aralarında tek tuğla; köşelik taşları
    const ust = h1 - en - 0.03; for (const s of [-1, 1]) { const u = (e) => x + s * e, n = 6, k = (ye - h0) / n; for (let i = 0; i < n; i++) { const a = Math.min(u(w + 0.01), u(ic - 0.03)), b = Math.max(u(w + 0.01), u(ic - 0.03)), y = h0 + i * k; orgu(Y("Tas"), Y("Harc"), M, { u0: a, u1: b, h0: y + 0.045, h1: y + k, boy: [1, 1.1], en: [1, 1.1], g: 0.006, kose: 0.02, oyn: 0.006, pah: 0.012, kal: [0.018, 0.026], dip: 0.004, K: R.kTas, harc: R.harc, r }); dik4("Tugla", M, a + 0.005, b - 0.005, y + 0.006, y + 0.036, 0.018, sec(R.tugla)); }
      // Köşelik: kemerin dışında kalan alan
      const E = O.filter(([a]) => s * (a - x) >= 0).sort((a, b) => s * (a[0] - b[0])), Q = [[u(0.004), ust], ...E.map(([a, b]) => [s * (a - x) < 0.004 ? u(0.004) : a, b + 0.05]), [u(ic - 0.03), ye + 0.03], [u(ic - 0.03), ust]]; if (s < 0) Q.reverse(); pano("kdTas", M, Q.reverse(), 0.018, kar(sec(R.kTas), 0.92)); }
    // Kemer taşları: taş, üç tuğla, taş …; tepede taş
    const dz = []; for (let i = 0; i < 7; i++) { for (let j = 0; j < 3; j++) dz.push([1, 0]); dz.push([i === 3 ? 3.4 : 3, 1]); } for (let j = 0; j < 3; j++) dz.push([1, 0]); const top = dz.reduce((t, q) => t + q[0], 0), A = (w1, H2, f) => { const e = f * PI, u = x - w1 * Math.cos(e); return [u, f <= 0 || f >= 1 ? ye : yayF(w1, H2, ye, 0.42, x)(u)]; }; let t = 0;
    for (const [e, tas] of dz) { const f0 = (t + 0.07) / top, f1 = (t + e - 0.07) / top, m = tas ? 4 : 1, F = (k) => f0 + ((f1 - f0) * k) / m, IQ = Array.from({ length: m + 1 }, (_, k) => A(w, H, F(k))), OQ = Array.from({ length: m + 1 }, (_, k) => A(w + G, H + G + 0.03, F(k))), Q = [...IQ, ...OQ.reverse()].reverse(), c = tas ? sec(R.kTas) : kar(sec(R.tugla), 1.05); pano(tas ? "kdTas" : "kdTugla", M, Q, 0.024, c); yanlar(tas ? "kdTas" : "kdTugla", M, [...Q, Q[0]], 0.024, 0.002, kar(c, 0.75)); t += e; }
    const O2 = yayN(w + G + 0.045, H + G + 0.08, ye, 0.42, 28, x); pano("kdTugla", M, [...O2, ...[...O].reverse()].reverse(), 0.03, kar(R.kirmizi, 1.08)); yanlar("kdTugla", M, [...O2].reverse(), 0.03, 0.004, kar(R.kirmizi, 0.8));
    // Açıklığın içi: alınlık, ahşap atkı, mermer söve, parmaklık, karanlık cam
    const dr = -0.2; yanlar("kdTugla", M, [[x - w, h0], [x - w, ye], ...I.slice(1, -1), [x + w, ye], [x + w, h0]], 0.004, -0.4, kar(R.kirmizi, 0.85)); pano("kdTugla", M, [[x + w, ye], ...[...I].reverse().slice(1, -1), [x - w, ye]].reverse(), -0.12, kar(R.kirmizi, zik ? 0.72 : 0.86)); dik4("Ahsap", M, x - w, x + w, ye - 0.1, ye + 0.03, -0.09, R.ahsap, -0.4);
    if (zik) { const f = yayF(w, H, ye, 0.42, x), n = 12, s = (2 * w) / n; for (let j = -1; j < 14; j++) for (let i = 0; i < n; i++) { const a = x - w + i * s, y = ye + 0.02 + j * 0.062, e = i % 2 ? [0.05, 0] : [0, 0.05], ymax = Math.min(f(a + 0.004), f(a + s - 0.004)); if (y < ye + 0.03 || y + 0.085 > ymax) continue; pano("kdTugla", M, [[a, y + e[0]], [a + s, y + e[1]], [a + s, y + e[1] + 0.034], [a, y + e[0] + 0.034]], -0.112, kar(sec(R.kTugla), 0.95 + r() * 0.1)); } }
    const sv = 0.075, yt = ye - 0.1; for (const s of [-1, 1]) dik4("Mermer", M, ...[x + s * w, x + s * (w - sv)].sort((a, b) => a - b), ha, yt, -0.1, R.mermer, -0.4); dik4("Mermer", M, x - w, x + w, yt - 0.09, yt, -0.098, R.mermer, -0.4); dik4("Mermer", M, x - w - 0.02, x + w + 0.02, ha - 0.05, ha + 0.05, 0.03, kar(R.mermer, 0.94), -0.4);
    const p = w - sv, y0 = ha + 0.05, y1 = yt - 0.09; pano("kdCam", M, [[x - p, y0], [x + p, y0], [x + p, y1], [x - p, y1]], -0.32, R.cam); for (const u of [x - p + 0.02, x, x + p - 0.02]) dik4("Duz", M, u - 0.022, u + 0.022, y0, y1, -0.29, renk("#a3a296"), -0.32);
    const N = 5, m = Math.round((y1 - y0) / ((2 * p) / N)); for (let i = 1; i < N; i++) { const u = x - p + (2 * p * i) / N; cubuk(S, "kdDuz", M(u, y0, dr), M(u, y1, dr), 0.0095, R.demir, 6); } for (let j = 1; j < m; j++) { const y = y0 + ((y1 - y0) * j) / m; cubuk(S, "kdDuz", M(x - p, y, dr + 0.004), M(x + p, y, dr + 0.004), 0.0095, R.demir, 6); if (!cep) for (let i = 1; i < N; i++) { const u = x - p + (2 * p * i) / N; dik4("Duz", M, u - 0.018, u + 0.018, y - 0.018, y + 0.018, dr + 0.02, R.demir, dr - 0.01); } }
    return { h0: h0, h1: h1, w: () => [x - cw, x + cw] };
  }
  const cerceveDelik = (x, ha, ye) => ({ h0: ha - 0.03, h1: ye + 0.72 + 0.36 + 0.5, w: () => [x - 1.31, x + 1.31] });

  function govde() {
    const ton = eskime(r, { H: H1, ak: 0.12, nem: 0.14, leke: 0.1, akH: 0.8 }), F = hat([-W, 0], [W, 0]), G = hat([-W, -D], [-W, 0]), A = hat([W, -D], [-W, -D]), E0 = hat([W, 0], [W, B0]), E1 = hat([W, B1], [W, -D]);
    const pF = [W - 0.02, 0.5, 2.45], pG = [[D - 5.93, 0.26, 2.32], [D - 2.47, 0.26, 2.32]];
    moloz(F, 0, F.l, -2.3, H1, [cerceveDelik(...pF)], (u, h) => ton(u, h)); pencere(F, pF[0], 0.5, pF[1], pF[2], true);
    moloz(G, 0, G.l, -0.4, H1, pG.map((q) => cerceveDelik(...q)), (u, h) => ton(u + 9, h)); for (const q of pG) pencere(G, q[0], 0.56, q[1], q[2], false);
    moloz(A, 0, A.l, 1.2, H1, [], (u, h) => ton(u + 18, h)); moloz(E0, 0, E0.l, -2.3, H1, [], (u, h) => ton(u + 27, h)); moloz(E1, 0, E1.l, -0.6, H1, [], (u, h) => ton(u + 31, h));
    // Giriş çıkıntısı: iri taş ve tuğla sıraları, sivri kemerli yuva
    const Z = W + PX, L = [hat([W, B0], [Z, B0]), hat([Z, B0], [Z, B1]), hat([Z, B1], [W, B1])], tk = { tas: R.kTas, tugla: R.tugla, harc: R.harc, boyT: 0.2, bant: 0.12, m: 2, en: [0.26, 0.5], ton: (u, h) => 0.86 * ton(u, h) }, m = L[1].l / 2, kw = 1.45, kh = 1.75, ky = 3.35, dl = { h0: 0, h1: ky + kh + 0.34, y: ky, w: (h) => { const q = kw + 0.3; if (h <= ky) return [m - q, m + q]; let a = 0, b = q; const f = yayF(q, kh + 0.33, ky, 0.4, 0); for (let k = 0; k < 18; k++) { const c = (a + b) / 2; f(c) > h ? (a = c) : (b = c); } return [m - a, m + a]; } };
    tasTugla(T, L[0], 0, PX, -2.3, 5.56, tk); tasTugla(T, L[1], 0, L[1].l, 0, 5.56, { ...tk, delik: [dl] }); tasTugla(T, L[2], 0, PX, -0.6, 5.56, tk);
    const I = yayN(kw, kh, ky, 0.4, 40, m), O = yayN(kw + 0.3, kh + 0.33, ky, 0.4, 40, m); for (let i = 0; i < 40; i++) { const Q = [O[i], O[i + 1], I[i + 1], I[i]].reverse(), c = i % 5 === 2 ? sec(R.kTas) : sec(R.tugla); pano("kdTugla", L[1], Q, 0.012, c); } yanlar("kdTugla", L[1], [[m - kw, 0], ...I, [m + kw, 0]], 0.012, -0.7, kar(R.kirmizi, 0.85)); pano("kdSiva", L[1], [[m - kw, 0], [m + kw, 0], ...[...I].reverse()], -0.7, renk("#b9ab98")); for (const s of [-1, 1]) dik4("Tas", L[1], ...[m + s * kw, m + s * (kw + 0.3)].sort((a, b) => a - b), 0, ky, 0.008, R.kTas[1]);
  }
  // Köşeleri yerel (a, b) olan halka: L = [[dışa, h, ton]..]
  const halka = (ad, K, L, c) => { const n = K.length, of = (d) => K.map((p, i) => { const q = K[(i + n - 1) % n], s = K[(i + 1) % n], u = (x, y) => { const l = Math.hypot(y[0] - x[0], y[1] - x[1]); return [(y[1] - x[1]) / l, -(y[0] - x[0]) / l]; }, e = u(q, p), f = u(p, s), k = 1 + e[0] * f[0] + e[1] * f[1]; return [p[0] - ((e[0] + f[0]) / k) * d, p[1] - ((e[1] + f[1]) / k) * d]; }), y = S.b(ad); for (let k = 1; k < L.length; k++) { const A = of(L[k - 1][0]), B = of(L[k][0]); for (let i = 0; i < n; i++) { const j = (i + 1) % n, l = Math.hypot(K[j][0] - K[i][0], K[j][1] - K[i][1]) / 4; y.dort(V(...A[i], L[k - 1][1]), V(...A[j], L[k - 1][1]), V(...B[j], L[k][1]), V(...B[i], L[k][1]), [0, k * 0.07, l, k * 0.07, l, k * 0.07 + 0.07, 0, k * 0.07 + 0.07], kar(c, L[k][2] ?? 1)); } } };
  const ta = KA * Math.tan(PI / 8), tb = KB * Math.tan(PI / 8), OK = [[-ta, KM + KB], [ta, KM + KB], [KA, KM + tb], [KA, KM - tb], [ta, KM - KB], [-ta, KM - KB], [-KA, KM - tb], [-KA, KM + tb]]; // önden bakınca soldan sağa, sonra arkaya

  function ortu() {
    const Kd = [[-W, 0], [W, 0], [W, B0], [W + PX, B0], [W + PX, B1], [W, B1], [W, -D], [-W, -D]];
    halka("kdTas", Kd, [[0.02, H1, 0.7], [0.06, H1 + 0.05, 0.9], [0.13, H1 + 0.09, 0.8], [0.14, H1 + 0.2, 1]], R.silme); halka("kdKursun", Kd, [[0.14, H1 + 0.2, 0.7], [0.2, H1 + 0.21, 0.6], [0.2, H1 + 0.29, 0.8], [0.1, H1 + 0.34, 1], [-0.9, H1 + 0.52, 1.05]], R.kursun);
    // Köşelerde piramit çatıcıklar
    const y = Y("Kursun"), z0 = H1 + 0.33; for (const sa of [-1, 1]) for (const sb of [-1, 1]) { const C = [sa * (W + 0.08), sb > 0 ? 0.08 : -D - 0.08], p = [sa * (ta - 0.05), C[1]], q = [C[0], KM + sb * (tb - 0.05)], t = [sa * (KA + ta) / 2 * 1.03, KM + sb * (KB + tb) / 2 * 1.03], N = (A, B, E) => { const U = [[0, 0], [1, 0], [0.5, 0.7]]; y.dort(V(...A), V(...B), V(...E), V(...E), [...U[0], ...U[1], ...U[2], ...U[2]], kar(R.kursun, 0.95 + r() * 0.1)); y.dort(V(...B), V(...A), V(...E), V(...E), [...U[0], ...U[1], ...U[2], ...U[2]], R.kursun); }, zt = 6.72; N([...p, z0], [...C, z0], [...t, zt]); N([...C, z0], [...q, z0], [...t, zt]); N([...p, z0], [...t, zt], [sa * ta * 0.9, KM + sb * (KB - 0.1), z0 + 0.2]); N([...q, z0], [...t, zt], [sa * (KA - 0.1), KM + sb * tb * 0.9, z0 + 0.2]); cubuk(S, "kdKursun", V(...C, z0 + 0.01), V(...t, zt), 0.035, kar(R.kursun, 1.04), 6); }
    // Çıkıntının örtüsü
    kutuY("kdKursun", W - 0.1, W + PX + 0.12, B1 - 0.1, B0 + 0.1, H1 + 0.29, H1 + 0.4, R.kursun);
    kasnak(); const KD = [...OK]; kirpi(KD, K1);
    halka("kdKursun", OK, [[0.1, K1 + 0.4, 0.5], [0.44, K1 + 0.41, 0.55], [0.45, K1 + 0.5, 0.75], [0.36, K1 + 0.55, 1], [-0.3, K1 + 0.78, 1.06], [-0.5, K1 + 0.8, 1]], R.kursun);
    const C = P(0, KM); S.torna("kdKursun", C, [[3.75, g + K1 + 0.62], [3.52, g + K1 + 0.74], [3.44, g + K1 + 0.8]], cep ? 36 : 64, kar(R.kursun, 0.98), 6); kubbe(S, "kdKursun", C, g + K1 + 0.72, 3.42, 2.3, 24, R.kursun, { ara: 1 });
    S.torna("kdYaldiz", C, [[0.09, g + 11.45], [0.05, g + 11.62], [0.13, g + 11.78], [0.05, g + 11.93], [0.09, g + 12.05], [0.03, g + 12.18], [0.012, g + 12.5]], 14, renk("#8f8a72"));
  }
  function kasnak() {
    const ton = eskime(r, { H: K1, ak: 0.1, nem: 0, leke: 0.1, akH: 0.6 }); for (let i = 0; i < 8; i++) { const M = hat(OK[i], OK[(i + 1) % 8]), L = M.l, m = L / 2, tk = { tas: R.kTas, tugla: R.kTugla, harc: R.kHarc, boyT: 0.215, bant: 0.135, m: 2, en: [0.2, 0.44], dikey: 0.05, ton: (u, h) => ton(u + i * 3, h) };
      if (i % 2) { tasTugla(T, M, 0, L, K0 - 0.1, K1, tk); continue; }
      const w = 0.4, kh = 0.56, ky = 7.2, G = 0.42, dl = { h0: K0 - 0.12, h1: ky + kh + G + 0.02, y: ky, w: (h) => { const q = h <= ky ? w + 0.02 : 0; if (h <= ky) return [m - q, m + q]; let a = 0, b = w + G; const f = yayF(w + G, kh + G, ky, 0.35, 0); for (let k = 0; k < 18; k++) { const c = (a + b) / 2; f(c) > h ? (a = c) : (b = c); } return [m - a, m + a]; } };
      tasTugla(T, M, 0, L, K0 - 0.1, K1, { ...tk, delik: [dl] }); const I = yayN(w, kh, ky, 0.35, 34, m), O = yayN(w + G, kh + G, ky, 0.35, 34, m); pano("kdHarc", M, [...O, ...[...I].reverse()].reverse(), 0, R.kHarc); for (let j = 0; j < 34; j++) { const e = (p, q) => [p[0] + (q[0] - p[0]) * 0.1, p[1] + (q[1] - p[1]) * 0.1], Q = [e(O[j], O[j + 1]), e(O[j + 1], O[j]), e(I[j + 1], I[j]), e(I[j], I[j + 1])].reverse(); pano("kdTugla", M, Q, 0.012, sec(R.kTugla)); }
      const O2 = yayN(w + G + 0.05, kh + G + 0.05, ky, 0.35, 34, m); pano("kdTugla", M, [...O2, ...[...O].reverse()].reverse(), 0.02, R.kTugla[1]); yanlar("kdTugla", M, [...O2].reverse(), 0.02, -0.004, R.kTugla[3]);
      // Alçı petek: iç içe dizilmiş yuvarlak camlar
      yanlar("kdSiva", M, [[m - w, K0 - 0.1], ...I, [m + w, K0 - 0.1]], 0.01, -0.22, kar(R.kHarc, 0.85)); const y0 = K0 + 0.02; pano("kdSiva", M, [[m - w, y0], [m + w, y0], ...[...I].reverse()], -0.16, R.alci); const f = yayF(w, kh, ky, 0.35, m), q = 0.066, s = 0.158; let sr = 0; for (let y = y0 + 0.1; y < ky + kh - 0.05; y += s * 0.87, sr++) for (let u = m - 3 * s + (sr % 2 ? s / 2 : 0); u < m + 3 * s; u += s) { if (Math.abs(u - m) > w - 0.035) continue; const k = y < ky ? 1 : f(Math.abs(u - m) + m) - y; if (k < q * 0.9) continue; const Q = Array.from({ length: cep ? 8 : 14 }, (_, n, t = (n / (cep ? 8 : 14)) * 2 * PI) => [Math.max(m - w + 0.02, Math.min(m + w - 0.02, u + Math.cos(t) * q)), y + Math.sin(t) * q]); pano("kdDuz", M, Q, -0.152, R.petek); pano("kdSiva", M, Q.map(([a, b]) => [a - 0.012, b + 0.012]).filter((_, n) => n >= 0), -0.156, kar(R.alci, 0.72)); }
    }
  }
  // Kirpi saçak: üç sıra köşeli tuğla, aralarında düz sıra
  function kirpi(K, h) { for (let i = 0; i < 8; i++) { const M = hat(K[i], K[(i + 1) % 8]), L = M.l, t = [K[(i + 1) % 8][0] - K[i][0], K[(i + 1) % 8][1] - K[i][1]].map((v) => v / L), dg = [(t[0] - t[1]) * Math.SQRT1_2, (t[1] + t[0]) * Math.SQRT1_2], n = Math.round(L / 0.125), dn = P(...dg).map((v, k) => v - C0[k]), dt = P(...t).map((v, k) => v - C0[k]);
    for (let j = 0; j < 3; j++) { const z = 0.03 + j * 0.105, e = z * Math.tan(PI / 8), y = h + j * 0.135, c = (u, d) => M(u, 0, d).slice(0, 2); S.kutu("kdTugla", c(L / 2, z - 0.09), dt, g + y - 0.002, L + 2 * e, 0.2, 0.04, kar(sec(R.kirpi), 0.95)); for (let q = 0; q <= n; q++) S.kutu("kdTugla", c(-e + ((L + 2 * e) * q) / n, z - 0.01), dn, g + y + 0.036, 0.098, 0.098, 0.098, kar(sec(R.kirpi), 0.88 + r() * 0.24), 0.6); } } }

  // Camlı, açık yeşil sac giriş odası; altında taş kaide
  function oda() {
    const K = [[W + PX, -2], [7.1, -2], [9.35, -7.5], [W + PX, -7.5]], F = hat(K[0], K[1]), G = hat(K[1], K[2]), A = hat(K[2], K[3]), y0 = -0.48, y1 = 0.75, y2 = 2.75;
    const orT = { K: R.dTas, harc: R.dHarc, r, boy: [0.13, 0.19], en: [0.24, 0.6], g: 0.01, kose: 0.02, oyn: 0.008, pah: 0.012, kal: [0, 0.02], dip: -0.008, ince: !cep }; const nis = { h0: -1.95, h1: -0.6, w: () => [0.62, 1.62] };
    orgu(Y("Tas"), Y("Harc"), F, { ...orT, u0: 0, u1: F.l, h0: -4.2, h1: y0 }); orgu(Y("Tas"), Y("Harc"), G, { ...orT, u0: 0, u1: G.l, h0: -4.2, h1: y0, delik: [nis] });
    { const D0 = [[0.62, -1.95], [1.62, -1.95], [1.62, -0.6], [0.62, -0.6]]; yanlar("kdTas", G, [...D0, D0[0]].reverse(), 0, -0.35, kar(R.dTas[2], 0.75)); pano("kdTas", G, D0, -0.35, kar(R.dTas[2], 0.6)); dik4("Duz", G, 0.86, 1.42, -1.62, -0.92, -0.26, renk("#26282a"), -0.35); dik4("Duz", G, 0.92, 1.36, -1.56, -0.98, -0.245, renk("#dcdcd6"), -0.26); }
    for (const [M, n] of [[F, 4], [G, 8]]) { const L = M.l, s = L / n; dik4("Boya", M, 0, L, y0, y1, 0.02, kar(R.sac, 0.97)); for (const h of [y0, y1 - 0.02, y2 - 0.05]) dik4("Boya", M, 0, L, h, h + 0.06, 0.035, R.sacA); for (let i = 0; i <= n; i++) dik4("Boya", M, Math.max(0, i * s - 0.022), Math.min(L, i * s + 0.022), y1, y2, 0.03, R.sacA); for (let j = 1; j < 3; j++) { const h = y1 + ((y2 - y1) * j) / 3; dik4("Boya", M, 0, L, h - 0.018, h + 0.018, 0.028, R.sacA); } for (let i = 0; i < n; i++) for (let j = 0; j < 3; j++) { const h = y1 + ((y2 - y1) * j) / 3, h2 = h + (y2 - y1) / 3; pano("kdMermer", M, [[i * s, h], [(i + 1) * s, h], [(i + 1) * s, h2], [i * s, h2]], 0, kar(sec(R.perde), 0.9 + r() * 0.14)); } if (n === 8) for (let i = 1; i < 4; i++) dik4("Boya", M, (L * i) / 4 - 0.01, (L * i) / 4 + 0.01, y0, y1, 0.026, R.sacA); }
    pano("kdBoya", A, [[0, -1.5], [A.l, -1.5], [A.l, y2], [0, y2]], 0, R.sac);
    // Eğimli sac çatı: türbeye doğru yükselir, dışa saçaklı
    const E = [[W + PX, -1.72, 3.42], [7.32, -1.72, 2.86], [9.95, -7.75, 2.86], [W + PX, -7.75, 3.42]], y = Y("Boya"), u = [0, 0, 1, 0, 1, 1, 0, 1]; y.dort(...E.map((q) => V(...q)), u, R.sacA); y.dort(...E.map(([a, b, h]) => V(a, b, h - 0.07)).reverse(), u, kar(R.sac, 0.8)); for (let i = 0; i < 3; i++) { const p = E[i], q = E[i + 1]; y.dort(V(p[0], p[1], p[2] - 0.07), V(q[0], q[1], q[2] - 0.07), V(...q), V(...p), u, kar(R.sac, 0.92)); } y.dort(V(W + PX, -2, y2), V(7.1, -2, y2), V(7.1, -2, 2.88), V(W + PX, -2, 3.4), u, R.sac);
  }
  function cevre() {
    const orT = { K: R.dTas, harc: R.dHarc, r, boy: [0.13, 0.19], en: [0.22, 0.55], g: 0.011, kose: 0.02, oyn: 0.009, pah: 0.012, kal: [0, 0.02], dip: -0.008, ince: !cep, ton: (u, h) => 0.9 + 0.12 * Math.sin(u * 1.7 + h * 2) }, kapak = (M, h, c, d0 = -0.32, d1 = 0.07) => { const q = [[0, d0], [M.l, d0], [M.l, d1], [0, d1]], y = Y("Tas"); y.dort(M(0, h, d1), M(M.l, h, d1), M(M.l, h, d0), M(0, h, d0), [0, 0, M.l / 4, 0, M.l / 4, 0.1, 0, 0.1], c); y.dort(M(0, h - 0.1, d1), M(M.l, h - 0.1, d1), M(M.l, h, d1), M(0, h, d1), [0, 0, M.l / 4, 0, M.l / 4, 0.03, 0, 0.03], kar(c, 0.85)); y.dort(M(M.l, h - 0.1, d0), M(0, h - 0.1, d0), M(0, h, d0), M(M.l, h, d0), [0, 0, M.l / 4, 0, M.l / 4, 0.03, 0, 0.03], kar(c, 0.8)); return q; };
    // Sokak yanı istinat duvarı: sağda yuvarlanıp kaideye bağlanır; solda biraz yüksek ve geride
    for (let i = 1; i < SUR.length; i++) { const M = hat(SUR[i - 1], SUR[i]); orgu(Y("Tas"), Y("Harc"), M, { ...orT, u0: 0, u1: M.l, h0: -5.4, h1: HS - 0.1 }); kapak(M, HS, R.kapak); mizrakli(S, "kdBoya", M, 0, M.l, HS, HS + 1.35, { ara: 0.125, q: 0.009, c: R.yesil, d: -0.14, kusak: [0.08, 0.86] }); }
    const L = hat([-17, 2.3], [-0.25, 2.3]); orgu(Y("Tas"), Y("Harc"), L, { ...orT, u0: 0, u1: L.l, h0: -5.6, h1: -1.6 }); kapak(L, -1.5, R.kapak); mizrakli(S, "kdBoya", L, 0, L.l, -1.5, -0.2, { ara: 0.125, q: 0.009, c: R.yesil, d: -0.14, kusak: [0.08, 0.86] }); { kutuY("kdTas", -0.55, -0.2, 2.0, 2.86, -5.4, -1.6, kar(R.dTas[0], 0.9)); kutuY("kdTas", -0.6, -0.16, 1.96, 2.9, -1.6, -1.5, R.kapak); }
    // Ön bahçe: duvardan türbeye yükselen çimen
    const y = Y("Duz"), u = [0, 0, 1, 0, 1, 0.5, 0, 0.5], c1 = R.cim, KP = [[-0.6, 0, -0.98], [-0.25, 0, -1.1], [2.2, 0, -1.2], [W, 0, -1.25], [W, -2.2, -1.25], [W + PX, -2.2, -1.25]], DP = [[-0.6, 2.2, -1.62], ...SUR.map(([a, b]) => [a, b - 0.1, HS - 0.08])]; const dis = [[-0.6, 2.2, -1.62], DP[1], DP[2], DP[3], DP[4], [6.95, -2.05, HS]]; for (let i = 1; i < KP.length; i++) y.dort(V(...dis[i - 1]), V(...dis[i]), V(...KP[i]), V(...KP[i - 1]), u, c1);
    y.dort(V(-17, 2.4, -1.62), V(-0.6, 2.4, -1.62), V(-0.6, 0, -0.98), V(-17, 0, -0.75), u, c1);
    const cimZ = new Map(), bahce = (q) => { const a = -3.6 + q() * 10.3, t = q(); const dn = a < 3.1 ? 2.6 : a < 5.8 ? 2.6 - (a - 3.1) * 0.7 : 0.7 - (a - 5.8) * 2; const b0 = a < W ? 0 : -2.1, b = b0 + 0.05 + t * (dn - b0 - 0.15), k = a < W ? Math.max(0, b) / Math.max(0.5, dn) : Math.min(1, (a - W) / 2.6 + t * 0.5); if (b <= dn) cimZ.set(a, -1.2 + (a < -0.25 ? -0.4 : -1.05) * k); return b > dn ? null : [a, b]; };
    cimen(S, "kdYap", (a, b, z = 0) => V(a, b, cimZ.get(a) ?? z), cep ? 5200 : 6500, bahce, r, R.ot, [0.14, 0.42]);
    // Mezarlık yanı: türbe önündeki toprak, sağda alçak kapak duvarı, solda mermer kapaklı duvar
    y.dort(V(-20, -4.4, 0.02), V(-20, 0.2, 0.02), V(-W, 0.05, 0.12), V(-W, -6.6, 0.12), u, R.toprak); y.dort(V(-20, 0.2, 0.02), V(-20, 0.7, 0), V(-W, 0.5, 0.05), V(-W, 0.05, 0.12), u, R.toprak);
    { const M = hat([-17, 0.75], [-W, 0.12]); orgu(Y("Tas"), Y("Harc"), M, { ...orT, u0: 0, u1: M.l, h0: -1.6, h1: 0.1 }); kapak(M, 0.2, R.kapakM, -0.5, 0.06); const N = hat([-W, -0.38], [-17, 0.25]); orgu(Y("Tas"), Y("Harc"), N, { ...orT, u0: 0, u1: N.l, h0: -0.1, h1: 0.1 }); }
    { const M = hat([-20, -4.55], [-W, -6.62]); orgu(Y("Tas"), Y("Harc"), M, { ...orT, u0: 0, u1: M.l, h0: -0.2, h1: 2.42, boy: [0.16, 0.26], K: R.tas, harc: kar(R.harc, 1.05), kose: 0.05 }); const n = 14, s = M.l / n; for (let i = 0; i < n; i++) { const N = (q, h, d) => M(i * s + q, h, d), c = kar(R.kapakM, 0.95 + r() * 0.08), Q = [[0.004, 0.09], [s - 0.004, 0.09], [s - 0.004, -0.72], [0.004, -0.72]], ym = Y("Mermer"); ym.dort(...Q.map(([q, d]) => N(q, 2.62, d)), [0, 0, 0.4, 0, 0.4, 0.2, 0, 0.2], c); ym.dort(N(0.004, 2.44, 0.09), N(s - 0.004, 2.44, 0.09), N(s - 0.004, 2.62, 0.09), N(0.004, 2.62, 0.09), [0, 0, 0.4, 0, 0.4, 0.05, 0, 0.05], kar(c, 0.86)); } }
    // Üst mezarlık ve aşınmış taşlar
    y.dort(V(-20, -15.5, 2.62), V(-20, -5.2, 2.5), V(-W, -7.3, 2.5), V(-W, -15.5, 2.62), u, kar(R.toprak, 1.08)); y.dort(V(-W, -15.5, 2.62), V(-W, -8.6, 2.5), V(10, -9.5, -0.6), V(10, -15.5, 0.4), u, kar(R.cim, 0.8)); y.dort(V(W + PX, -7.5, -0.7), V(9.3, -7.6, -0.7), V(9.75, -9.5, -0.6), V(-W, -8.6, 2.5), u, kar(R.cim, 0.8));
    { const M = hat([-W, -7.2], [-W, -8.55]); orgu(Y("Tas"), Y("Harc"), M, { ...orT, u0: 0, u1: M.l, h0: 0, h1: 2.5 }); }
    for (const [a, b, w, H, e, ti] of [[-12.6, -8.1, 0.34, 1.15, 0.16, 1], [-9.2, -10.6, 0.3, 1.6, 0.24, 0], [-9.8, -8.75, 0.36, 1.6, 0.3, 0], [-9.3, -8.0, 0.3, 1.42, 0.26, 0], [-8.7, -7.95, 0.2, 1.75, 0.2, 0], [-14.6, -9.6, 0.36, 1.5, 0.2, 1]]) { const c = sec(R.mezar), N = 12, L0 = ti ? [[1, 0], [1.04, 0.6], [0.95, 0.8], [0.6, 0.93], [0.12, 1]] : [[1, 0], [0.98, 0.7], [0.96, 0.9], [0.8, 0.97], [0.3, 1]], f = r() * 0.5 - 0.25; const y2 = Y("Mermer"); for (let j = 1; j < L0.length; j++) for (let i = 0; i < N; i++) { const pt = (n, [q, z]) => { const t = (n / N) * 2 * PI, x = Math.sign(Math.cos(t)) * Math.abs(Math.cos(t)) ** 0.6 * w * 0.5 * q * 1.6, k = Math.sign(Math.sin(t)) * Math.abs(Math.sin(t)) ** 0.6 * e * 0.6 * (ti ? 1 : q); return V(a + x * Math.sin(f) + k * Math.cos(f), b + x * Math.cos(f) - k * Math.sin(f), 2.45 + z * H); }; y2.dort(pt(i + 1, L0[j - 1]), pt(i, L0[j - 1]), pt(i, L0[j]), pt(i + 1, L0[j]), [i / 12, L0[j - 1][1], (i + 1) / 12, L0[j - 1][1], (i + 1) / 12, L0[j][1], i / 12, L0[j][1]], kar(c, 0.75 + 0.3 * L0[j][1])); } }
    for (const [a0, a1, b0, b1] of [[-16.2, -13.0, -8.3, -7.6], [-12.2, -9.0, -8.75, -8.15], [-13.5, -10.2, -10.9, -10.2]]) kutuY("kdMermer", a0, a1, b0, b1, 2.4, 2.66, sec(R.mezar));
    for (let i = 0; i < (cep ? 500 : 1800); i++) { const a = -16 + r() * 12, b = -4.2 + r() * 3.9 - (i % 3 ? 0 : 7), z = b > -4.5 ? 0.13 : 2.57, q = r() * 7, s = 0.02 + r() * 0.03, Q = (x, k) => V(a + Math.cos(q) * x - Math.sin(q) * k, b + Math.sin(q) * x + Math.cos(q) * k, z + r() * 0.012); if (b < -4.5 && b > -7.3) continue; Y("Yap").dort(Q(-s, 0), Q(0, -s * 0.5), Q(s, 0), Q(0, s * 0.5), [0, 0, 1, 0, 1, 1, 0, 1], sec(R.yaprak)); }
    // Demir kapı ve arkasındaki parmaklık
    { const M = hat([9.4, -7.62], [9.85, -8.75]), y0 = yolK(9.6, -8.2); for (const q of [0.03, M.l - 0.03]) dik4("Boya", M, q - 0.035, q + 0.035, y0 - 0.2, y0 + 2.25, 0.04, R.yesil, -0.04); dik4("Boya", M, 0, M.l, y0 + 0.08, y0 + 1.0, 0.012, R.yesil, -0.01); for (let i = 0; i <= 9; i++) { const q = 0.08 + ((M.l - 0.16) * i) / 9; cubuk(S, "kdBoya", M(q, y0 + 1), M(q, y0 + 1.95 + 0.42 * Math.sin((i / 9) * PI)), 0.01, R.yesil, 5); } let e = null; for (let i = 0; i <= 14; i++) { const k = M(0.05 + ((M.l - 0.1) * i) / 14, y0 + 1.95 + 0.42 * Math.sin((i / 14) * PI)); if (e) cubuk(S, "kdBoya", e, k, 0.018, R.yesil, 5); e = k; }
      const N = hat([9.85, -8.75], [10, -17]); orgu(Y("Tas"), Y("Harc"), N, { ...orT, u0: 0, u1: N.l, h0: -3, h1: 0.2 }); kapak(N, 0.3, R.kapak); mizrakli(S, "kdBoya", N, 0, N.l, 0.3, 1.5, { ara: 0.13, q: 0.009, c: R.yesil, d: -0.14, kusak: [0.08, 0.86] }); }
  }
  function bitki() {
    const gv = govdeCiz(S, "kdKabuk", V, R.kabuk), D1 = (a, b, z, q, H, s) => gv([[a, b, z, q * 1.25], [a + 0.05 * s, b, z + 0.8, q], [a + 0.16 * s, b + 0.05, z + H * 0.45, q * 0.85], [a + 0.12 * s, b, z + H * 0.8, q * 0.5], [a + 0.1 * s, b, z + H, q * 0.12]]);
    // Türbe önündeki iki sedir: dallar türbenin üstünde açılır
    const sedir = (a, b, z, H, n, R0) => { for (let i = 0; i < n; i++) { const t = r() * 2 * PI, h = z + H * (0.52 + 0.5 * ((i + r()) / n)), l = R0 * (1.1 - 1.6 * (h - z - H * 0.5) / H) * (0.6 + r() * 0.5), p1 = [a + Math.cos(t) * l, b + Math.sin(t) * l, h - 0.35 + r() * 0.5]; cubuk(S, "kdDuz", V(a, b, h - 0.2), V(...p1), 0.035, R.kabuk, 5); const m = cep ? 26 : 120; for (let k = 0; k < m; k++) { const u = 0.25 + 0.8 * r(), w = (r() - 0.5) * 1.1 * u, x = a + Math.cos(t) * l * u - Math.sin(t) * w, y = b + Math.sin(t) * l * u + Math.cos(t) * w, q = h - 0.25 * u - Math.abs(w) * 0.3 + (r() - 0.5) * 0.16, s = 0.12 + r() * 0.16, f = r() * 7, c = Math.cos(f) * s, d = Math.sin(f) * s; Y("Yap").dort(V(x - c, y - d, q), V(x + d * 0.22, y - c * 0.22, q + 0.03), V(x + c, y + d, q - 0.05), V(x - d * 0.22, y + c * 0.22, q + 0.03), [0, 0, 1, 0, 1, 1, 0, 1], kar(sec(R.igne), 0.8 + r() * 0.5)); } } };
    D1(-5.75, -3.95, 0, 0.33, 14, -1); D1(-8.85, -3.2, 0, 0.32, 15, 1); D1(-12.6, -8.9, 2.4, 0.42, 14, 1); D1(-7.0, -9.2, 2.4, 0.2, 12, 1); sedir(-5.6, -3.95, 0, 14, cep ? 12 : 24, 3.6); sedir(-8.7, -3.2, 0, 15, cep ? 12 : 22, 3.8); sedir(-12.5, -8.9, 2.4, 14, cep ? 12 : 20, 4);
    const N = (a, b, z, H, R1, n) => igneliAgac(S, "kd", P(a, b), g + z, { H, R: R1, alt: 0.12, n: cep ? n * 0.5 : n, boy: 1.05, r, L: R.igne, kabuk: R.kabuk }); N(6.4, -8.5, -0.8, 14.5, 2.5, 3000); N(10.9, -9.2, -1.2, 14, 2.5, 2800); N(-10.6, -13.4, 2.4, 13, 2.7, 2000);
  }
  o.yap = () => { const ic = (x, y) => { const [a, b] = ab(x, y); return a > -19 && a < 13 && b > -17 && b < 14; }; aralikAc(S, o, ic); duvarSil(S, ic); bosalt(S, o, [[-18, 11, -16, 3], [-6, 19, 3, 20], [9, 19, -6, 20]]); govde(); ortu(); oda(); cevre(); bitki(); };
  return o;
}
