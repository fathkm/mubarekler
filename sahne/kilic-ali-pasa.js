// KILIÇ ALİ PAŞA TÜRBESİ (İstanbul, Tophane; Mimar Sinan): sekiz kenarlı küfeki taş türbe, önü açık giriş nişi, basık kurşun kubbe.
// Dayanak: Commons'taki serbest fotoğraflar (Ahmet Yurtbakan 2025; Dosseman 2019; sokaktan ve havadan görünüşler), OpenStreetMap sınırları. Kapının yönü (yaklaşık 41°) caminin yan duvarına paralel sayıldı; yükseklikler kapıdan ve pencere oranlarından kestirildi. Güney yüzlerinin fotoğrafı yok, görünen yüzlerin düzeni sürdürüldü.
// (a, b): kapı yüzüne bakana göre sağa ve kapıdan dışa; h: zeminden.
import { renk } from "./yapi.js";
import { rasgele } from "./dokular.js";
import { cubuk } from "./hudayi.js";
import { tasDuvar, duzM, ot } from "./uc-kumbetler-orgu.js";
import { takim, sirala, dikis } from "./tahir-zuhre-orgu.js";
import { PI, kar, aralikAc, profil, yayF, yayN, kemerTas } from "./cimcime-ortak.js";
import { R, klMalzeme } from "./kilic-ali-pasa-doku.js";
import { cevreKur, CAMI, CESME, CESME_ALAN } from "./kilic-ali-pasa-cevre.js";
import { cevre30, YES } from "./cevre30.js";

const AZ = (41 * PI) / 180, A = 5.0, E = A * Math.tan(PI / 8), H = 7.45, K2 = 4.4, TEP = 13.2;
export function kilicAliPasa(S) {
  const kay = S.t?.kay || [0, 0], n = [Math.sin(AZ), Math.cos(AZ)], t = [-n[1], n[0]], C = [0 - kay[0], -0.3 - kay[1]], P = (a, b) => [C[0] + t[0] * a + n[0] * b, C[1] + t[1] * a + n[1] * b], ab = (x, y) => { const X = x - C[0], Y = y - C[1]; return [X * t[0] + Y * t[1], X * n[0] + Y * n[1]]; };
  const g = S.h0 + 0.02, W = (a, b, h) => [...P(a, b), g + h], r = rasgele(1587), cep = !!S.cep, hm = (x, y) => [x - kay[0], y - kay[1]], dk = (a, b, c, d) => [P(a, c), P(b, c), P(b, d), P(a, d)];
  const sekiz = (ap, k = 0) => Array.from({ length: 8 }, (_, i) => { const a = AZ + ((i + 0.5) * PI) / 4 + k, q = ap / Math.cos(PI / 8); return [C[0] + Math.sin(a) * q, C[1] + Math.cos(a) * q]; });
  const cm = CAMI.map((p) => hm(...p)), cs = CESME.map((p) => hm(...p)), icinde = (x, y, p) => { let v = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if (p[i][1] > y !== p[j][1] > y && x < ((p[j][0] - p[i][0]) * (y - p[i][1])) / (p[j][1] - p[i][1]) + p[i][0]) v = !v; return v; };
  const DN = [0.81, 0.587], DD = [0.587, -0.81], duv = (x, y) => [(x + kay[0]) * DN[0] + (y + kay[1]) * DN[1], (x + kay[0]) * DD[0] + (y + kay[1]) * DD[1]]; // sokak duvarına uzaklık ve boyunca
  const serbest = (x, y) => { const [a, b] = ab(x, y), q = Math.max(Math.abs(a), Math.abs(b), (Math.abs(a) + Math.abs(b)) * 0.7071); if (q < A + 0.35) return false; if (icinde(x, y, cm) || icinde(x, y, cs)) return false; const [d, s] = duv(x, y); if (Math.abs(d - 13) < 0.6 && s > -53 && s < 9.5) return false; return undefined; };
  const o = {
    C, g, P, W, serbest, T: P, merkez: C, yari: 8, on: n, tepe: TEP, vakit: "sabah", duz: [15, 36], dolu: [sekiz(A + 0.15), cm], engeller: [], insanOto: 0,
    sil: (b) => Math.hypot(b.m[0] - C[0], b.m[1] - C[1]) < 6 || icinde(...b.m, cm) || Math.hypot(b.m[0] + kay[0] + 4, b.m[1] + kay[1] - 56.4) < 8,
    alan: [["tasZ", CESME_ALAN.map((p) => hm(...p))], ["cim", dk(-9.5, 14.5, -11, 12.4)], ["tasZ", sekiz(A + 2.3)], ["tasZ", dk(-1.6, 1.6, 6.5, 11)], ["tasZ", dk(-9.5, 14.5, 9.6, 11.6)]],
    agac: [["servi", ...P(-7.8, 9.6), 0.95], ["cam", ...P(-10.4, -4.2), 1.2], ["servi", ...P(-9.8, 11.2), 0.75], ["cam", ...P(10.4, -4.6), 1.3], ["servi", ...P(9.2, -8.2), 1.1], ["servi", ...P(-8.2, -7.4), 1.1]],
    yayDar: [-12, 3], bakis: { u: n, e: 0.25, d: 17.5 }, hedefKay: [0, 0], yuru: [...P(0.4, 12), ...P(0.1, 8.4)], icMalzeme: () => klMalzeme(S.cep)
  };
  o.bakisSec = () => { if (globalThis.innerWidth < globalThis.innerHeight * 0.8) Object.assign(o.bakis, { e: 0.26, d: 27 }); }; o.bakisSec();
  o.ziyaret = () => [
    { yol: [W(5, 12, 1.8), W(3.2, 12.2, 1.75)], bak: W(0.1, 3, 4), ad: "Kılıç Ali Paşa Türbesi", yazi: "Türbe, Mimar Sinan’ın Tophane’de kurduğu külliyenin haziresindedir. Gövdesi sekiz kenarlıdır, bütünüyle kesme küfeki taşındandır. Üstünü basık bir kurşun kubbe örter." },
    { yol: [W(2.2, 10.6, 1.75), W(1, 10, 1.75)], bak: W(0, A, 4.9), ad: "Kapı yüzü", yazi: "Yüzü geniş bir sivri kemer kuşatır. İçindeki üç pencerenin alçı şebekelerinde petek gibi yuvarlak gözler vardır. Altındaki mermer kitabenin yazısı fotoğraflardan okunamadığı için burada yerine bezeme çizildi." },
    { yol: [W(7.4, 8.4, 2.6), W(9.6, 2.4, 2.8)], bak: W(2.6, -1.6, 3.7), ad: "Yan yüzler", yazi: "Altta beyaz mermer söveli, demir lokmalı pencereler; üstte ince silmelerle çerçevelenmiş petekli pencereler dizilir. Sinan gösterişi değil, ölçüyü ve taşın kendisini öne çıkarır." },
    { yol: [W(11.6, 9.4, 2.3), W(10.2, 8.3, 1.95)], bak: W(9.3, 3.4, 1.3), ad: "Denizcilerin haziresi", yazi: "Türbenin çevresinde denizciler ve topçular yatar. Öndeki taşlarda kıvrık dallar, burmalı kavuk ve yelpaze biçimli tepelik işlenmiştir. Arkadaki mermer mezarda kırık bir direk, sarılı yelken ve halat görülür: burası kaptanların mezarlığıdır." },
    { yol: [W(2, 14, 1.75), W(-1, 19, 1.75)], bak: [...hm(-24, 17), g + 11], ad: "Sinan’ın camisi", yazi: "Batıdaki cami, orta kubbesi ve iki yarım kubbesiyle küçük bir Ayasofya’yı andırır. Caddenin karşısında, 1732’de yapılan Tophane Çeşmesi durur." },
    { yol: [W(0.9, 9.4, 1.75), W(0.2, 7.9, 1.65)], bak: W(0, 3.5, 1.7), ad: "Kapının önünde", yazi: "Türbenin içini gösteren serbest bir fotoğraf bulamadık; içeriyi uydurmamak için ziyaret kapıda biter. Burada sessizce Fâtiha okunur." }
  ];
  o.insan = () => [[...P(-2.4, 8.6), S.h(...P(-2.4, 8.6)), P(0, 4), "dua", cep ? "ceketli" : "amca", 1], [...P(-4.4, 9.4), S.h(...P(-4.4, 9.4)), P(0, 5), "bagli", "hanim"]];
  const T = takim(S, "kl", { r, L: R.tas, dz: R.derz }), { Y, sec, pano, yanlar, kutu } = T, D4 = (a, b, c, d) => [[a, c], [b, c], [b, d], [a, d]], yuz = (k, ap = A) => duzM(C, AZ + (k * PI) / 4, ap, g);
  const leke = (u, h) => (0.96 + 0.07 * Math.sin(u * 1.7 + h * 0.9) * Math.sin(h * 1.3 + u * 0.5)) * (1 - 0.3 * Math.exp(-Math.max(0, h) / 0.35)) * (0.82 + 0.18 * Math.min(1, Math.max(0, (H - h) / 0.7)));
  const orgu = (M, h0, h1, U, delik = [], s = 0.36, kr = 1) => tasDuvar(Y("Tas"), M, sirala(h0, h1, s), U, { r, en: [0.55, 1.15], g: 0.0028, gu: 0.0024, dd: 0.007, delik, derz: R.derz, kal: () => (r() - 0.5) * 0.006, renk: (_, z, u, h) => { const q = z(); return kar(q < 0.1 ? sec(R.sicak, z) : q < 0.17 ? sec(R.pembe, z) : sec(R.tas, z), (0.93 + z() * 0.1) * kr * leke(u, h)); } });
  // Dikdörtgen çerçeve silmesi; q: genişlik
  const cer = (M, u0, u1, h0, h1, q, d = 0.035, c = R.silme) => profil(Y("Duz"), M, D4(u0, u1, h0, h1), [[0.004, -0.004, 0.55], [-0.01, d, 1.02], [-q * 0.36, d, 1.06], [-q * 0.42, d * 0.35, 0.62], [-q * 0.62, d * 0.4, 0.95], [-q * 0.72, d * 0.9, 1.05], [-q * 0.94, d * 0.8, 0.95], [-q, -0.004, 0.6]], c, { kapali: true });
  const halka8 = (ad, L, c, q = 1) => { for (let k = 0; k < 8; k++) for (let j = 1; j < L.length; j++) { const [a0, h0] = L[j - 1], [a1, h1, f = 1] = L[j], e0 = a0 * Math.tan(PI / 8), e1 = a1 * Math.tan(PI / 8), M0 = yuz(k, a0), M1 = yuz(k, a1), l = Math.hypot(a1 - a0, h1 - h0) / 4, m = 3; for (let i = 0; i < m; i++) { const s0 = -1 + (2 * i) / m, s1 = -1 + (2 * (i + 1)) / m, o0 = r(); Y(ad).dort(M0(s0 * e0, h0), M0(s1 * e0, h0), M1(s1 * e1, h1), M1(s0 * e1, h1), [o0 + (s0 * e0) / 4, j * 0.07, o0 + (s1 * e0) / 4, j * 0.07, o0 + (s1 * e1) / 4, j * 0.07 + l, o0 + (s0 * e1) / 4, j * 0.07 + l], kar(c, f * (0.96 + q * r() * 0.07))); } } };

  // Petekli alçı pencere: gerçek yuvarlak gözler
  function petek(M, x, w, y0, y1, hh, d, siv = 0.35, e = 0.071) {
    const f = yayF(w, hh, y1, siv, x), dis = [[x - w, y0], [x + w, y0], ...yayN(w, hh, y1, siv, 18, x).reverse()], D = [], p = e * 2.4, m = cep ? 7 : 12;
    for (let j = 0; ; j++) { const h = y0 + e + 0.05 + j * p * 0.87; if (h > y1 + hh) break; for (let i = -9; i <= 9; i++) { const u = x + (i + (j % 2) * 0.5) * p; if (Math.abs(u - x) + e > w - 0.02 || h + e + 0.02 > f(Math.min(x + w, Math.max(x - w, x + Math.abs(u - x) + e * 0.7)))) continue; D.push(Array.from({ length: m }, (_, k) => [u + e * Math.cos((k / m) * 2 * PI), h + e * Math.sin((k / m) * 2 * PI)])); } }
    pano("klDuz", M, dis, d, R.petek, undefined, D); pano("klDuz", M, dis, d - 0.09, renk("#5d6062")); if (!cep) for (const q of D) yanlar("klDuz", M, [...q, q[0]], d, d - 0.05, kar(R.petek, 0.6));
  }
  const ustDelik = (x, w, y0, y1, hh, siv = 0.35) => ({ u0: x - w, u1: x + w, alt: y0, ust: yayF(w, hh, y1, siv, x) });
  // Üst pencere: silmeli çerçeve, sivri taş kemer, içinde petek
  function ustPencere(M, x, w, { cw = w + 0.42, y0 = 4.2, y1 = 5.75, hh = 0.55, c0 = 3.86, c1 = 6.86 } = {}) {
    const p = yayN(w, hh, y1, 0.35, 26, x), q = yayN(w + 0.24, hh + 0.24, y1, 0.35, 26, x); kemerTas(Y("Tas"), M, p, q, 7, 0.014, () => kar(sec(R.tas), 0.9 + r() * 0.06), { dd: 0.01, bos: 0.004, derz: R.derz });
    yanlar("klDuz", M, [[x - w, y0], ...p, [x + w, y0], [x - w, y0]], 0.012, -0.2, kar(R.tas[0], 0.8)); petek(M, x, w, y0, y1, hh, -0.13); cer(M, x - cw, x + cw, c0, c1, 0.15);
  }
  // Alt pencere: mermer söve, lokmalı demir, üstünde boşaltma kemeri
  function altPencere(M, x, w, { y0 = 0.8, y1 = 2.5 } = {}) {
    const s = 0.2; pano("klDuz", M, D4(x - w - s, x + w + s, y0 - s, y1 + s), 0.03, R.mermer[0], undefined, [D4(x - w, x + w, y0, y1)]); yanlar("klDuz", M, [[x - w - s, y0 - s], [x - w - s, y1 + s], [x + w + s, y1 + s], [x + w + s, y0 - s], [x - w - s, y0 - s]], 0.03, -0.02, kar(R.mermer[1], 0.7)); yanlar("klDuz", M, [[x - w, y0], [x - w, y1], [x + w, y1], [x + w, y0], [x - w, y0]], 0.03, -0.32, kar(R.mermer[1], 0.72));
    profil(Y("Duz"), M, D4(x - w, x + w, y0, y1), [[-0.11, 0.03, 0.7], [-0.115, 0.05, 1.05], [-0.15, 0.05, 1], [-0.16, 0.03, 0.7]], R.mermer[1], { kapali: true });
    pano("klCam", M, D4(x - w, x + w, y0, y1), -0.3, renk("#6d6a66")); kutu("klAhsap", M, x, y0, 0.06, y1 - y0, -0.3, -0.26, R.ahsap); kutu("klAhsap", M, x, (y0 + y1) / 2, 2 * w, 0.06, -0.3, -0.26, R.ahsap);
    const nx = Math.round((2 * w) / 0.15), ny = Math.round((y1 - y0) / 0.165), d = -0.07; for (let i = 0; i <= nx; i++) { const u = x - w + 0.012 + ((2 * w - 0.024) * i) / nx; cubuk(S, "klDemir", M(u, y0, d), M(u, y1, d), 0.013, R.demir, 5); if (!cep) for (let j = 1; j < ny; j++) { const h = y0 + ((y1 - y0) * j) / ny; cubuk(S, "klDemir", M(u, h - 0.026, d), M(u, h + 0.026, d), 0.026, R.demir, 6); } } for (let j = 1; j < ny; j++) { const h = y0 + ((y1 - y0) * j) / ny; cubuk(S, "klDemir", M(x - w, h, d), M(x + w, h, d), 0.013, R.demir, 5); }
    const W1 = w + 0.13, hh = 0.62, yb = y1 + s + 0.06, p = yayN(W1, hh, yb, 0.22, 26, x), q = yayN(W1 + 0.27, hh + 0.25, yb, 0.22, 26, x); kemerTas(Y("Tas"), M, p, q, 9, 0.012, () => kar(sec(R.tas), 0.86 + r() * 0.08), { dd: 0.01, bos: 0.004, derz: R.derz }); pano("klTas", M, [[x - W1, yb], [x + W1, yb], ...p.slice().reverse()], 0.004, kar(R.tas[2], 0.93));
  }
  function govde() {
    const alt = (x, w) => ({ u0: x - w, u1: x + w, alt: 0.8, ust: () => 2.5 });
    for (let k = 1; k < 8; k++) { const M = yuz(k), cift = k % 2 === 0, L = cift ? [[-0.93, 0.44], [0.93, 0.44]] : [[0, 0.42]], uw = cift ? 0.36 : 0.35; orgu(M, 0.3, H, () => [-E, E], L.flatMap(([x, w]) => [alt(x, w), ustDelik(x, uw, 4.2, 5.75, 0.55)]));
      for (const [x, w] of L) { altPencere(M, x, w); ustPencere(M, x, uw, { cw: cift ? 0.72 : 0.78 }); } if (cift || k === 1 || k === 7) cer(M, -E + 0.24, E - 0.24, 0.44, 7.2, 0.18, 0.045); }
    // Taban: koyulaşmış taş; saçak silmesi, kurşun kenar, ikinci kademe
    halka8("Tas", [[A + 0.16, -0.5], [A + 0.16, 0.1, 0.8], [A + 0.12, 0.16, 1.05], [A + 0.05, 0.26, 0.9], [A, 0.31, 1]], R.koyu);
    halka8("Duz", [[A, H - 0.02], [A + 0.05, H + 0.02, 0.75], [A + 0.05, H + 0.1, 1], [A + 0.1, H + 0.13, 0.7], [A + 0.2, H + 0.27, 0.95], [A + 0.24, H + 0.29, 0.7], [A + 0.24, H + 0.37, 1]], R.silme); halka8("Kursun", [[A + 0.24, H + 0.37], [A + 0.33, H + 0.37, 0.7], [A + 0.33, H + 0.44, 1], [K2, H + 0.66, 1.25]], R.sac);
    const h2 = H + 0.55, h3 = H + 1.42; for (let k = 0; k < 8; k++) { const e = K2 * Math.tan(PI / 8); orgu(yuz(k, K2), h2, h3, () => [-e, e], [], 0.29); }
    halka8("Duz", [[K2, h3 - 0.02], [K2 + 0.05, h3 + 0.01, 0.75], [K2 + 0.05, h3 + 0.08, 1], [K2 + 0.18, h3 + 0.2, 0.9], [K2 + 0.18, h3 + 0.27, 1]], R.silme); halka8("Kursun", [[K2 + 0.18, h3 + 0.27], [K2 + 0.27, h3 + 0.27, 0.7], [K2 + 0.27, h3 + 0.34, 1], [K2 - 0.05, h3 + 0.46, 1.25]], R.sac);
    const y = h3 + 0.42, q = K2 - 0.02, Hk = 2.75, L = []; for (let i = 0; i <= 18; i++) { const f = (i / 18) * (PI / 2); L.push([Math.max(0.03, q * Math.cos(f)), g + y + Hk * Math.sin(f)]); } S.torna("klKursun", C, L, cep ? 36 : 72, R.kursun[0], 8, 0.25); dikis(S, "klKursun", C, L, 26, kar(R.kursun[1], 0.85), { q: 0.03 }); for (const j of [4, 9]) { const [a, h] = L[j]; for (let i = 0; i < 52; i++) { const z = (v) => [C[0] + Math.cos((v / 52) * 2 * PI) * (a + 0.01), C[1] + Math.sin((v / 52) * 2 * PI) * (a + 0.01), h]; cubuk(S, "klKursun", z(i), z(i + 1), 0.014, kar(R.kursun[1], 0.85), 4); } }
    S.torna("klKursun", C, [[0.42, -0.06], [0.3, 0.06], [0.1, 0.2], [0.06, 0.4], [0.15, 0.5], [0.06, 0.6], [0.05, 0.75], [0.13, 0.84], [0.05, 0.93], [0.04, 1.05], [0.09, 1.12], [0.01, 1.22]].map(([a, h]) => [a, g + y + Hk + h]), 14, renk("#6b7178"));
  }
  function kapi() {
    const M = yuz(0), D = 1.5, N = duzM(C, AZ, A - D, g), ka = yayF(0.52, 0.42, 1.78, 0.2), bx = 1.8, LB = 3.1;
    orgu(M, 0.3, H, () => [-E, E], [{ u0: -bx, u1: bx, alt: -1, ust: () => LB }, ustDelik(0, 0.4, 4.4, 5.6, 0.34, 0.04), ustDelik(-1.08, 0.33, 4.4, 5.06, 0.46, 0.35), ustDelik(1.08, 0.33, 4.4, 5.06, 0.46, 0.35)]);
    for (const [x, w, y1, hh, sv] of [[0, 0.4, 5.6, 0.34, 0.04], [-1.08, 0.33, 5.06, 0.46, 0.35], [1.08, 0.33, 5.06, 0.46, 0.35]]) { const p = yayN(w, hh, y1, sv, 26, x), q = yayN(w + 0.1, hh + 0.1, y1, sv, 26, x); yanlar("klDuz", M, [[x - w, 4.4], ...p, [x + w, 4.4], [x - w, 4.4]], 0.01, -0.2, kar(R.tas[0], 0.8)); kemerTas(Y("Tas"), M, p, q, 5, 0.012, () => kar(sec(R.tas), 0.92 + r() * 0.05), { dd: 0.008, bos: 0.003, derz: R.derz }); petek(M, x, w, 4.4, y1, hh, -0.12, sv); }
    { const p = yayN(1.62, 1.78, 4.62, 0.3, 48), q = yayN(1.94, 2.08, 4.62, 0.3, 48); kemerTas(Y("Tas"), M, p, q, 19, 0.045, () => kar(sec(R.tas), 0.8 + r() * 0.08), { dd: 0.012, bos: 0.004, derz: R.derz }); for (const [L, d1] of [[q, -0.004], [p, -0.004]]) yanlar("klDuz", M, L === p ? p : q.slice().reverse(), 0.045, d1, kar(R.tas[1], 0.55)); profil(Y("Duz"), M, q, [[0, 0.03, 0.7], [0.015, 0.075, 1.05], [0.06, 0.075, 1], [0.08, 0, 0.5]], R.silme); for (const s of [-1, 1]) for (const [a, h] of [[4.3, 0.32]]) kutu("klTas", M, s * 1.78, a, 0.32, h, -0.02, 0.03, kar(sec(R.tas), 0.92)); }
    // Kitabe levhası: yazısı okunamadığı için bezeme
    pano("klBezeme", M, D4(-0.95, 0.95, 3.68, 4.03), 0.045, R.mermer[2], (u, h) => [(u + 0.95) / 1.9, (h - 3.68) / 0.35]); yanlar("klDuz", M, [[-0.95, 3.68], [-0.95, 4.03], [0.95, 4.03], [0.95, 3.68], [-0.95, 3.68]], 0.045, -0.01, kar(R.mermer[0], 0.7));
    // Mermer hatıl: geçmeli taşlar
    { const X = [-1.98, -1.05, -0.35, 0.35, 1.05, 1.98]; for (let i = 1; i < X.length; i++) { const e = i % 2 ? 0.05 : -0.05, a = X[i - 1], b = X[i], q0 = i === 1 ? 0 : e, q1 = i === X.length - 1 ? 0 : -e; pano("klDuz", M, [[a - q0 + 0.004, LB + 0.22], [b - q1 - 0.004, LB + 0.22], [b + q1 - 0.004, LB + 0.55], [a + q0 + 0.004, LB + 0.55]], 0.06, kar(R.mermer[i % 3], 0.97)); } kutu("klDuz", M, 0, LB, 3.96, 0.22, -0.2, 0.07, R.mermer[0]); kutu("klDuz", M, 0, LB + 0.21, 3.98, 0.35, -0.02, 0.052, kar(R.mermer[1], 0.72)); }
    // Eyvanın içi
    orgu(N, 0.0, LB + 0.02, () => [-bx, bx], [{ u0: -0.74, u1: 0.74, alt: -1, ust: () => 2.5 }], 0.36, 0.6); for (const s of [-1, 1]) { const Q = P(s * bx, A - D / 2), Z = duzM(Q, AZ - (s * PI) / 2, 0, g); orgu(Z, 0, LB, () => [-D / 2, D / 2], [], 0.36, 0.72); }
    Y("Duz").dort(W(-bx, A - D, LB), W(bx, A - D, LB), W(bx, A, LB), W(-bx, A, LB), [0, 0, 0.9, 0, 0.9, 0.4, 0, 0.4], kar(R.tas[0], 0.45));
    const K0 = (a0, a1, b0, b1, h0, h1, ad, c) => { const m = P((a0 + a1) / 2, (b0 + b1) / 2); S.kutu(ad, m, t, g + h0, a1 - a0, b1 - b0, h1 - h0, c, 0.8); };
    for (const s of [-1, 1]) { const [a0, a1] = s < 0 ? [-bx, -0.86] : [0.86, bx]; K0(a0, a1, A - D, A + 0.1, -0.4, 0.42, "klTas", R.koyu); K0(a0 - 0, a1, A - D, A + 0.06, 0.42, 0.6, "klDuz", R.mermer[1]); const m = P(s * 0.96, A - 0.16); S.kutu("klDuz", m, t, g + 0.6, 0.17, 0.17, LB - 0.6, R.mermer[0], 0.85); for (const [h, w] of [[0.6, 0.23], [LB - 0.1, 0.23]]) S.kutu("klDuz", m, t, g + h, w, w, 0.1, R.mermer[2], 0.85); }
    // Çokgen döşeme
    K0(-0.86, 0.86, A - D, A + 0.25, -0.4, 0.05, "klTas", kar(R.koyu, 0.75)); for (let j = 0; j < 7; j++) for (let i = 0; i < 4; i++) { const cx = -0.78 + (i + (j % 2) * 0.5) * 0.47, cb = A - D + 0.12 + j * 0.34, q = 0.25, p = Array.from({ length: 6 }, (_, k) => { const a = PI / 6 + (k * PI) / 3, z = q * (0.86 + r() * 0.16); return [Math.min(0.84, Math.max(-0.84, cx + z * Math.cos(a))), Math.min(A + 0.95, Math.max(A - D, cb + z * 0.92 * Math.sin(a)))]; }); if (cx < 1.05) pano("klTas", (a, b, h) => W(a, b, h), p, cb > A + 0.2 ? 0.035 : 0.062, kar(sec(R.yol), 0.68 + r() * 0.16)); }
    // Kapı: mermer söve, kaş kemer, çivili ahşap kanatlar
    { const dis = [[-0.74, 0], [0.74, 0], [0.74, 2.5], [-0.74, 2.5]], ic = [[-0.52, 0.05], [0.52, 0.05], ...yayN(0.52, 0.42, 1.78, 0.2, 24).reverse()]; pano("klDuz", N, dis, 0.02, kar(R.mermer[1], 0.72), undefined, [ic]); yanlar("klDuz", N, [[-0.52, 0.05], ...yayN(0.52, 0.42, 1.78, 0.2, 24), [0.52, 0.05]], 0.02, -0.16, kar(R.mermer[1], 0.75)); K0(-0.7, 0.7, A - D - 0.05, A - D + 0.22, -0.1, 0.17, "klDuz", R.mermer[2]);
      const Z = (u, h, d = 0) => N(u, h, d - 0.12); pano("klAhsap", Z, ic, 0, R.ahsap); kutu("klAhsap", Z, 0, 0.17, 0.07, 1.95, 0, 0.045, R.ahsapA); for (const s of [-1, 1]) { for (const [h, b] of [[0.28, 0.5], [0.9, 0.86]]) for (const [e, d, k] of [[0, 0.02, 0.62], [0.025, 0.03, 1.15], [0.06, 0.012, 0.8]]) kutu("klAhsap", Z, s * 0.275, h + e, 0.38 - 2 * e, b - 2 * e, 0, d, kar(R.ahsapA, k)); pano("klAhsap", Z, [[s * 0.09, 1.86], [s * 0.45, 1.86], [s * 0.34, 1.98], [s * 0.09, 2.08]], 0.02, R.ahsapA); if (!cep) for (let j = 0; j < 9; j++) for (const u of [0.12, 0.275, 0.43]) kutu("klAltin", Z, s * u, 0.34 + j * 0.17, 0.022, 0.022, 0, 0.042, renk("#d5cdb8")); kutu("klAltin", Z, s * 0.09, 1.08, 0.03, 0.14, 0.03, 0.07, R.altin); } }
    // Bilgi panosu: yazısı uydurulmadı
    { const m = P(-1.28, A - D + 0.12); S.kutu("klDuz", m, t, g + 0.6, 0.7, 0.03, 1.72, R.levha); S.kutu("klDemir", m, t, g + 0.58, 0.74, 0.02, 1.76, renk("#9aa19a")); kutu("klDuz", M, 1.98, 1.65, 0.16, 0.34, 0, 0.02, renk("#eceeee")); }
  }
  o.yap = () => { aralikAc(S, o, (x, y) => { const [a, b] = ab(x, y), [d] = duv(x, y); return (a > -7.6 && a < 12.5 && b > -8 && d < 14) || Math.hypot(a, b) < 9.5 || icinde(x, y, cm) || Math.hypot(x + kay[0] + 4, y + kay[1] - 56.4) < 13 || (Math.abs(a) < 9 && b > 0 && b < 36); }); govde(); kapi(); cevreKur(S, o, { T, r, ab, hm, orgu, P, W, dk }); };
  // Çevre (30. tur): yalnız fotoğraflarda görülen parçalar
  return cevre30(S, o, (A) => {
    // Kapının iki yanındaki iri iğne yapraklılar ve sağdaki güllük
    A.ladin([9.4, -2.6], { R: 2.3, H: 10.5 }); A.ladin([-8.4, 3.2], { R: 2.4, H: 10 });
    A.cali([0.5, 6.7], { R: 0.95, H: 1.9, n: 900, b: 0.075, K: YES.gul, cicek: ["#e8b64a", "#e2a08c"].map(A.renk), co: 0.05 }); A.cali([-0.7, 6.2], { R: 0.7, H: 1.3, n: 480, b: 0.07, K: YES.gul });
  });
}
