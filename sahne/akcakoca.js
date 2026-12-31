// AKÇAKOCA BEY ANIT MEZARI (Kandıra, Baba Tepesi): otağ biçimli beyaz betonarme örtü, dikilitaş, taş döşeli yürüyüş yolu, bayraklar ve tepeden Karadeniz.
// Dayanak: Commons'taki on üç serbest lisanslı fotoğraf ve KÜRE Ansiklopedi (dikilitaş 12,86 m, yol 6,33 x 20,16 m). Yerler ve ölçüler havadan çekilmiş karenin kamera çözümünden.
// Yerel eksen P(a, b): örtünün ortası (0, 0); a yürüyüş yolundan dikilitaşa (doğunun 14° kuzeyi), b kuzeye; h döşemeden metre.
import { ccw } from "./yapi.js";
import { akMalzeme } from "./akcakoca-doku.js";
import { P2, UV, kar, kasa, cubuk, ag, cokgen, renk, B } from "./barok-ortak.js";
import { sokakK, agacKoy, caliKoy } from "./cevre-k.js";

const C = [-9.5, -2], t0 = (14 * Math.PI) / 180, e = [Math.cos(t0), Math.sin(t0)], f = [-e[1], e[0]], YUM = (t) => { t = Math.min(1, Math.max(0, t)); return t * t * (3 - 2 * t); };
const BYZ = renk("#f0f0ec"), GRI = renk("#c9cac6"), RP = 7.7, ACI = Array.from({ length: 6 }, (_, k) => 0.27 + ((k + 0.5) * (Math.PI - 0.54)) / 6), DIK = [7.6, -0.7], BYR = [1.9, -10], CES = [-9.5, 10.6], YOL = { a0: -21.7, a1: -5.5, b0: -2, b1: 4.3 }, MERD = 1.75;

export function akcakoca(S) {
  const P = (a, b) => [C[0] + a * e[0] + b * f[0], C[1] + a * e[1] + b * f[1]], ab = (x, y) => { const X = x - C[0], Y = y - C[1]; return [X * e[0] + Y * e[1], X * f[0] + Y * f[1]]; }, Z = S.ham(...C) + 0.35, Q = (a, b, h) => [...P(a, b), Z + h], cep = !!S.cep, r = S.r.bind(S); let kat = Z;
  for (const L of [S.v.bina, S.binalar]) for (const b of L || []) { const [x, y] = b.m || [b.p[0] - 4.5, b.p[1]]; if (!b.ad && Math.hypot(x, y) < 80) b.kat = 1; } // tepedeki yapılar alçaktır
  const zem = (a, b) => { let h = -0.32; if (a < -9) h -= 1.35 * YUM((-9 - a) / 15); if (b < -4) h -= 0.5 * YUM((-4 - b) / 12); return h; }; // çimin döşemeye göre yüksekliği
  const dk = (a0, a1, b0, b1) => ccw([P(a0, b0), P(a1, b0), P(a1, b1), P(a0, b1)]), daire = (a, b, q, n = 40) => Array.from({ length: n }, (_, i) => P(a + q * Math.cos((i / n) * P2), b + q * Math.sin((i / n) * P2)));
  const o = {
    P, ab, Q, Z, T: P, merkez: P(-5.5, 0), yari: 9, on: [-e[0], -e[1]], tepe: 11, vakit: "ogle", insanOto: 0, get icKat() { return kat; }, set icKat(k) { kat = k; },
    bakis: { u: [-0.42 * e[0] - 0.91 * f[0], -0.42 * e[1] - 0.91 * f[1]], e: 0.15, d: 35.5 }, yuru: [...P(-29, 0.8), ...P(-19, 0.8)],
    dolu: [ccw(cokgen(4, 0.8).map(([x, y]) => P(DIK[0] + x, DIK[1] + y)))], engeller: [], icMalzeme: () => akMalzeme(S.cep), alan: [["cim", daire(-5, 0, 19)], ["kaldirimZ", daire(0, 0, 8.4)]],
    agac: [["cinar", -6.2, 9.4, 0.62], ["cinar", -14.6, 13.6, 0.72], ["cinar", 3.4, 12.6, 0.55], ["cam", -23, 16.5, 1.0], ["cinar", -28.5, 15, 0.95], ["cinar", -35, 9.5, 0.9], ["cinar", -19.5, 20.5, 0.9], ["servi", 9.5, 23, 1.35], ["cam", 26, -13, 0.85], ["cinar", 20.5, 14.5, 0.62], ["cinar", 25, 5, 0.6], ["cinar", 13, 21, 0.7], ["cinar", -2.5, 23, 0.85]].map(([t, a, b, k]) => [t, ...P(a, b), k]),
    sil: (b) => { const [a, y] = ab(...b.m); return Math.hypot(a + 4, y) < 24; },
    yer(x, y, h) { const [a, b] = ab(x, y), d = Math.hypot(Math.max(0, Math.abs(a + 7) - 15), b), k = YUM((d - 12) / 16), H = Z + zem(a, b); if (Math.hypot(a, b) < RP - 0.25 || (a > YOL.a0 + 0.2 && a < 0 && b > YOL.b0 + 0.15 && b < YOL.b1 - 0.15)) return Math.min(H, Z) - 0.25; return H + (h - H) * k; },
    yama: { m: C, y: 34 }
  };
  o.serbest = (x, y) => {
    const [a, b] = ab(x, y), q = Math.hypot(a, b); kat = Z; if (a > YOL.a0 - 4.6 && a < YOL.a0 && b > -0.6 && b < 3.4) { kat = Z - MERD * Math.min(1, (YOL.a0 - a) / 4.2); return true; }
    if (Math.abs(a - DIK[0]) < 1 && Math.abs(b - DIK[1]) < 1) return false; if (Math.abs(a) < 1.95 && Math.abs(b) < 1.95) return false;
    if (q < RP - 0.4) { if (q > 2.9 && q < 5.9) for (const s of [0, Math.PI]) for (const t of ACI) { const d = Math.abs(Math.sin(Math.atan2(b, a) - t - s)) * q; if (Math.cos(Math.atan2(b, a) - t - s) > 0 && d < 0.5) return false; } return true; }
    if (a > YOL.a0 && a < -5 && b > YOL.b0 + 0.6 && b < YOL.b1 - 0.6) return true; if (a > YOL.a0 - 0.8 && a < -6 && b > -4.2 && b < YOL.b1 + 0.8) return false; if (q < RP + 0.4) return false; if (Math.abs(a - CES[0]) < 2.6 && Math.abs(b - CES[1]) < 2.4) return false; return undefined;
  };
  const H = 1.7;
  o.ziyaret = () => [
    { yol: [Q(-34, -4, H - MERD), Q(-31, -1.5, H - MERD)], bak: Q(-2, 0, 2.8), ad: "Baba Tepesi", yazi: "Akçakoca Bey, Osmanlı'nın kuruluş yıllarında Kocaeli yöresinin fethini yöneten gazilerdendir. Anıt mezarı Kandıra'da, Karadeniz'i gören Baba Tepesi'ndedir ve 22 Haziran 1974'te açıldı." },
    { yol: [Q(-27.6, 1.4, H - MERD), Q(-23.8, 1.4, H - 0.9), Q(-20.4, 1.3, H)], bak: Q(0, 0, 2.7), ad: "Yürüyüş yolu", yazi: "Ahşap basamaklardan çıkılan yol kırık mermer parçalarıyla döşelidir. İki yanında beyaz alçak duvarlar ve ince direkler uzanır; yolun ucunda anıt mezar ile dikilitaş görünür." },
    { yol: [Q(-14, 1, H), Q(-9.4, 0.4, H)], bak: Q(0, 0, 3.2), ad: "Otağ", yazi: "Beyaz beton örtü bir otağı andırır. İki yarım koni arasında ince bir açıklık bırakılmıştır; etekler çadır kanadı gibi dışa kıvrılır, eğik ayaklar gövdeyi yere bağlar. Anıtın mimarı Suat Uygun'dur." },
    { yol: [Q(-6, 0, H), Q(-3.6, 0, H)], bak: Q(0.6, 0, 0.9), ad: "Huzurda", yazi: "Kabir, dört basamaklı koyu renkli mermer kaidenin üstündedir; ortası toprak bırakılmış, bitki dikilmiştir. Burada ayakta, sessizce Fâtiha okunur." },
    { yol: [Q(-3.4, -0.4, H), Q(-2.5, 0, H)], bak: Q(1.5, 0.1, 5.4), ad: "Örtünün altı", yazi: "İki yarım koni tepede birleşir; aralarındaki yarığın iki yanında düz beton duvarlar iner. Yanları açık olduğu için rüzgâr ve ışık kabrin üstünden geçer. Örtünün iç yüzü fotoğraflarda görünmediğinden yaklaşık çizildi." },
    { yol: [Q(-3.6, -6.2, 1.8), Q(-0.8, -13.2, 2.2), Q(4, -16, 2.4)], bak: Q(7.2, 0, 6.6), ad: "Dikilitaş", yazi: "Örtünün doğusunda 12,86 metre yüksekliğinde beyaz bir dikilitaş vardır. Yukarı doğru incelir ve tepesi eğik kesilmiştir. Yanındaki yüksek direkte Türk bayrağı dalgalanır." },
    { yol: [Q(12, -12, 0), Q(12, 3, 0), Q(6, 14, 0)].map((p) => [p[0], p[1], S.h(p[0], p[1]) + 1.7]), bak: Q(-60, 260, 2), ad: "Karadeniz yönü", yazi: "Baba Tepesi yaklaşık 217 metre yüksekliktedir. Kuzeydeki bu ağaçların ardında ormanlık tepeler ve Karadeniz uzanır. Deniz yerden seçilmez, tepenin havadan çekilen fotoğrafında görünür." }
  ];
  o.insan = () => [[...P(-2.05, -2.0), Z, P(0, 0), "dua", "amca"], [...P(-2.05, 2.0), Z, P(0, 0), "dua", "genc"], [...P(-13, 2.8), Z, P(0, 0), "bagli", "hanim", 1], [...P(-16.5, -0.6), Z, P(0, 0), "bagli", "ceketli", 1]];
  o.yap = () => { suz(); otag(); kabir(); doseme(); yol(); dikilitas(); direkler(); cesme(); cevre(); deniz(); }; 
  // Otağın çevresindeki koyu çalılar
  { const once = o.yap; o.yap = () => { once(); const A2 = sokakK(S, 701); const G = A2.goz(o, P(0, 0)); caliKoy(S, [[G(11, -3), 1.8], [G(13.5, -4), 1.9], [G(-12, -5), 1.6], [G(9.8, -6), 1.5]]); for (const [s, t] of [[-10.5, 5], [-8.6, 6.5], [10.4, 5.5], [13.6, 4]]) { const p = G(s, t), z = S.h(...p); A2.kiris([...p, z - 0.1], [...p, z + 5.4], 0.07, "#eef0ef"); } agacKoy(S, [["cinar", G(-14, -7), 0.6, "gurgen"]]); }; }
  return o;

  function suz() {
    const yakin = (x, y, d) => { const [a, b] = ab(x, y); return Math.hypot(a + 5, b) < d; }; if (S.ekAgac) S.ekAgac = S.ekAgac.filter(([, x, y]) => !yakin(x, y, 32));
    if (S.serpistir) { const es = S.serpistir, el = new Set(o.agac.map((q) => q[1] + "_" + q[2])), uz = ([x, y]) => { const [a, b] = ab(x, y); return !yakin(x, y, 30) && !(b < 0 && b > -46 && a > -40 && a < 24); }; S.serpistir = function (b) { const d = es.call(this, b); for (const t of ["cinar", "servi", "cam"]) if (d.agac?.[t]) d.agac[t] = d.agac[t].filter((q) => el.has(q[0] + "_" + q[1]) || uz(q)); for (const k of ["lamba", "yeni", "tas"]) if (d[k]) d[k] = d[k].filter(uz); return d; }; }
  }
  /* ---- Otağ: iki yarım koni, kıvrık etek dilimleri, eğik ayaklar ---- */
  function otag() {
    const ad = "akBeton", K = [[0.02, 6.62], [0.55, 6.05], [1.4, 5.2], [2.2, 4.42], [2.95, 3.78], [3.25, 3.6]], kal = 0.17, m = cep ? 10 : 20, bos = (q) => 0.15 + 0.19 * Math.min(q, 4.6), ac = (q, g) => (q < 0.5 ? Math.PI / 2 - (Math.PI / 2 - Math.asin(bos(0.5) / 0.5)) * 1 : Math.asin(bos(q) / q)) * g, nk = (q, h, t) => [...P(q * Math.cos(t), q * Math.sin(t)), Z + h];
    for (const s of [0, Math.PI]) {
      // Üst ve alt yüz; tepeye yakın bölüm kapalı külah
      const tt = (q, u) => { const g = ac(Math.max(q, 0.5), 1); return s + g + (Math.PI - 2 * g) * u; };
      for (const [d, k] of [[0, 1], [-kal * 1.4, 0.93]]) ag(S.b(ad), (i, j) => { const [q, h] = K[j]; return nk(Math.max(0.02, q), h + d, j < 1 ? s + (Math.PI * i) / m : tt(q, i / m)); }, m, K.length - 1, kar(BYZ, k), (i, j) => [(i / m) * 2.2, j * 0.24]);
      for (const u of [0, 1]) for (let j = 2; j < K.length; j++) { const [q0, h0] = K[j - 1], [q1, h1] = K[j]; S.b(ad).dort(nk(q0, h0, tt(q0, u)), nk(q1, h1, tt(q1, u)), nk(q1, h1 - kal * 1.4, tt(q1, u)), nk(q0, h0 - kal * 1.4, tt(q0, u)), [0, 0, 0.3, 0, 0.3, 0.06, 0, 0.06], kar(BYZ, 0.97)); }
      // Yarığın iki yanında kabuktan etek hizasına inen düz duvarlar
      { const y1 = s ? -1 : 1, E = [-3.2, -2.4, -1.6, -0.8, 0, 0.8, 1.6, 2.4, 3.2], hs = (a) => { const v = Math.abs(a); for (let j = 1; j < K.length; j++) if (v <= K[j][0]) return K[j - 1][1] + ((K[j][1] - K[j - 1][1]) * Math.max(0, v - K[j - 1][0])) / (K[j][0] - K[j - 1][0]) - 0.12; return 3.5; }, W = (a, i, h) => Q(a, y1 * (bos(Math.max(0.5, Math.abs(a))) + i * 0.15), h), hu = (a) => Math.max(3.4, Math.min(hs(a), 5.85)); for (let j = 1; j < E.length; j++) { const p = E[j - 1], q = E[j]; for (const i of [0, 1]) S.b(ad).dort(W(p, i, 3.05), W(q, i, 3.05), W(q, i, hu(q)), W(p, i, hu(p)), [p / 4, 0.8, q / 4, 0.8, q / 4, hu(q) / 4, p / 4, hu(p) / 4], kar(BYZ, i ? 0.9 : 0.97)); S.b(ad).dort(W(p, 0, 3.05), W(q, 0, 3.05), W(q, 1, 3.05), W(p, 1, 3.05), [0, 0, 0.2, 0, 0.2, 0.04, 0, 0.04], kar(BYZ, 0.94)); } }
      // Etek dilimleri: ayak hizasında yarık, kenarı yukarı kıvrık
      const snr = [null, ...ACI.map((t) => t + s), null], pr = [[2.9, 3.8], [3.3, 3.56], [3.65, 3.44], [4.0, 3.44], [4.32, 3.52], [4.6, 3.72]], alt = [[3.0, 3.52], [3.3, 3.34], [3.68, 3.22], [4.1, 3.22], [4.46, 3.32], [4.76, 3.57]];
      for (let k = 0; k < 7; k++) { const yar = (q) => (q > 3.35 ? (0.1 + 0.09 * Math.min(1, q - 3.35)) / q : 0), a0 = (q) => (k ? snr[k] + yar(q) : tt(q, 0)), a1 = (q) => (k < 6 ? snr[k + 1] - yar(q) : tt(q, 1)), n = cep ? 3 : 6, V = (L, i, j) => { const q = L[j][0], A0 = a0(q), A1 = a1(q), t = i / n, a = A0 + (A1 - A0) * t, d = Math.min(1, Math.max(0, (q - 3.3) / 0.35)), R = q * 1.03, x = q * Math.cos(a) * (1 - d) + R * (Math.cos(A0) * (1 - t) + Math.cos(A1) * t) * d, y = q * Math.sin(a) * (1 - d) + R * (Math.sin(A0) * (1 - t) + Math.sin(A1) * t) * d; return [...P(x, y), Z + L[j][1]]; }; // dilimler düz kenarlı kanatlardır
       
        for (const [L, c] of [[pr, 1], [alt, 0.93]]) ag(S.b(ad), (i, j) => V(L, i, j), n, pr.length - 1, kar(BYZ, c), (i, j) => [i * 0.09, j * 0.11]); ag(S.b(ad), (i, j) => V(j ? pr : alt, i, 5), n, 1, BYZ, (i, j) => [i * 0.09, j * 0.05]);
        for (const u of [0, n]) for (let j = 1; j < pr.length; j++) S.b(ad).dort(V(alt, u, j - 1), V(alt, u, j), V(pr, u, j), V(pr, u, j - 1), [0, 0, 0.1, 0, 0.1, 0.06, 0, 0.06], kar(BYZ, 0.95)); }
      // Ayaklar
      for (const t of ACI) { const a = t + s, u = [Math.cos(a), Math.sin(a)], w = [-u[1], u[0]], N = (q, d, h) => Q(u[0] * q + w[0] * d, u[1] * q + w[1] * d, h), k = 0.15, L = [[4.72, -0.05], [5.72, -0.05], [3.86, 3.42], [2.62, 3.86]]; // iç alt, dış alt, dış üst, iç üst
        const Y = S.b(ad); for (const d of [-k, k]) { const q = L.map(([x, h]) => N(x, d, h)), z = d > 0 ? q.slice().reverse() : q; Y.dort(...z, [0, 0, 0.25, 0, 0.25, 0.95, 0, 0.95], kar(BYZ, 0.97)); } for (const [i, j] of [[0, 3], [1, 2]]) Y.dort(N(L[i][0], -k, L[i][1]), N(L[i][0], k, L[i][1]), N(L[j][0], k, L[j][1]), N(L[j][0], -k, L[j][1]), [0, 0, 0.08, 0, 0.08, 1, 0, 1], BYZ); }
    }
    for (const s of [0, Math.PI]) { const q = 0.5, g = ac(q, 1), n = 6; for (let i = 0; i < n; i++) { const a = s - g + (2 * g * i) / n, b = s - g + (2 * g * (i + 1)) / n; S.b(ad).dort(nk(0.02, 6.62, a), nk(0.55, 6.05, a), nk(0.55, 6.05, b), nk(0.02, 6.62, b), [0, 0, 0.2, 0, 0.2, 0.1, 0, 0.1], BYZ); S.b(ad).dort(nk(0.55, 6.05, a), nk(0.55, 5.812, a), nk(0.55, 5.812, b), nk(0.55, 6.05, b), [0, 0, 0.08, 0, 0.08, 0.05, 0, 0.05], kar(BYZ, 0.95)); S.b(ad).dort(nk(0.55, 5.812, a), nk(0.02, 6.382, a), nk(0.02, 6.382, b), nk(0.55, 5.812, b), [0, 0, 0.2, 0, 0.2, 0.1, 0, 0.1], kar(BYZ, 0.9)); } }
  }
  function kabir() {
    const M = "akKoyuMermer"; [1.55, 1.27, 1.0, 0.8].forEach((w, i) => { kasa(S, M, Q, -w, w, -w, w, i ? i * 0.17 - 0.02 : -0.1, (i + 1) * 0.17 - 0.035, kar(B, 0.93)); kasa(S, M, Q, -w - 0.03, w + 0.03, -w - 0.03, w + 0.03, (i + 1) * 0.17 - 0.035, (i + 1) * 0.17, B); }); const y = 0.68, w = 0.66;
    kasa(S, "akToprak", Q, -w, w, -w, w, y - 0.02, y + 0.07, B); for (const s of [-1, 1]) { kasa(S, M, Q, -w - 0.05, w + 0.05, s * w - 0.045, s * w + 0.045, y + 0.13, y + 0.2, kar(B, 1.45)); kasa(S, M, Q, s * w - 0.045, s * w + 0.045, -w, w, y + 0.13, y + 0.2, kar(B, 1.45)); for (const u of [-1, -0.33, 0.33, 1]) { kasa(S, M, Q, u * w - 0.07, u * w + 0.07, s * w - 0.055, s * w + 0.055, y, y + 0.25, kar(B, 1.5)); if (Math.abs(u) < 1) kasa(S, M, Q, s * w - 0.055, s * w + 0.055, u * w - 0.07, u * w + 0.07, y, y + 0.25, kar(B, 1.5)); } }
    for (let i = 0; i < (cep ? 60 : 150); i++) { const a = (r() * 2 - 1) * 0.55, b = (r() * 2 - 1) * 0.55, t = r() * P2, L = 0.14 + r() * 0.2, k = 0.03, h = y + 0.05; S.b("akYaprak").dort(Q(a - k * Math.sin(t), b + k * Math.cos(t), h), Q(a + k * Math.sin(t), b - k * Math.cos(t), h), Q(a + (L * 0.4) * Math.cos(t), b + (L * 0.4) * Math.sin(t), h + L), Q(a + (L * 0.35) * Math.cos(t), b + (L * 0.35) * Math.sin(t), h + L), UV, renk(["#4d6b33", "#5f7e3c", "#3d5a2b"][i % 3])); }
  }
  function doseme() {
    const n = cep ? 40 : 72, D = Array.from({ length: n }, (_, i) => P(RP * Math.cos((i / n) * P2), RP * Math.sin((i / n) * P2))); S.b("akMozaik").duz(D, null, Z, B, 0.25);
    const c = P(0, 0); S.torna("akBeton", c, [[RP + 0.12, Z - 1.6], [RP + 0.12, Z + 0.07]], n, kar(BYZ, 0.95), 12, 0.25); S.torna("akBeton", c, [[RP + 0.12, Z + 0.07], [RP - 0.1, Z + 0.07], [RP - 0.1, Z - 0.02]], n, BYZ, 12, 0.25);
    for (const b of [-0.9, 0.9]) kasa(S, "akBeton", Q, -RP + 0.6, -1.7, b - 0.04, b + 0.04, -0.05, 0.012, GRI);
    for (const t of [3.7, 4.1, 4.55, 5.0, 5.5]) { const a = (RP + 0.35) * Math.cos(t), b = (RP + 0.35) * Math.sin(t); kasa(S, "akMetal", Q, a - 0.17, a + 0.17, b - 0.1, b + 0.1, -0.12, 0.16, renk("#3a3d40")); }
  }
  function yol() {
    const { a0, a1, b0, b1 } = YOL, ad = "akBeton"; S.b("akMozaik").dort(Q(a0, b0, 0.004), Q(-6.4, b0, 0.004), Q(-6.4, b1, 0.004), Q(a0, b1, 0.004), [0, 0, 3.8, 0, 3.8, 1.6, 0, 1.6], B); for (const b of [-0.2, 1.2, 2.6]) kasa(S, ad, Q, a0 + 0.1, a1 - 1, b - 0.03, b + 0.03, -0.03, 0.013, GRI);
    kasa(S, ad, Q, a0, -6.1, b0 - 0.26, b0, -2.6, 0.5, BYZ); kasa(S, ad, Q, a0, -5.9, b0 - 0.31, b0 + 0.05, 0.5, 0.56, kar(BYZ, 1.03)); // güney korkuluğu
    kasa(S, ad, Q, a0 - 0.02, -16.4, -3.6, b0, -2.9, 0.42, BYZ); kasa(S, ad, Q, a0 - 0.07, -16.35, -3.66, b0 + 0.02, 0.42, 0.48, kar(BYZ, 1.03)); kasa(S, "akMozaik", Q, a0 + 0.24, -16.7, -3.4, b0 - 0.04, 0.47, 0.485, B);
    kasa(S, ad, Q, -16, -6.2, b1, b1 + 0.26, -2.6, 0.5, BYZ); kasa(S, ad, Q, -16, -6.1, b1 - 0.05, b1 + 0.31, 0.5, 0.56, kar(BYZ, 1.03));
    // Kuzeybatıdaki eğik levha duvar
    { const L = [[a0, -2.8], [-15.7, -2.8], [-15.9, 0.5], [-17.2, 3.9], [-19.9, 2.6], [a0, 0.12]], n = L.length, b = [b1, b1 + 0.34], Y = S.b(ad); for (const s of [0, 1]) { const p = L.map(([a, h]) => Q(a, b[s], h)), u = L.map(([a, h]) => [a / 4, h / 4]), z = (i, j, k, l) => { const w = s ? [l, k, j, i] : [i, j, k, l]; Y.dort(...w.map((q) => p[q]), w.flatMap((q) => u[q]), BYZ); }; z(0, 1, 2, 5); z(5, 2, 3, 4); } for (let i = 1; i < n; i++) { const j = (i + 1) % n; Y.dort(Q(L[i][0], b[0], L[i][1]), Q(L[j][0], b[0], L[j][1]), Q(L[j][0], b[1], L[j][1]), Q(L[i][0], b[1], L[i][1]), [0, 0, 0.5, 0, 0.5, 0.08, 0, 0.08], kar(BYZ, 1.02)); }
      const c = -18.6, g = 0.42, z = b1 - 0.03; S.b("akLevha").dort(Q(c - g, z, 0.75), Q(c + g, z, 0.75), Q(c + g, z, 1.95), Q(c - g, z, 1.95), UV, B); kasa(S, "akMetal", Q, c - g - 0.03, c + g + 0.03, z + 0.005, z + 0.03, 0.72, 1.98, renk("#8a7a52")); }
    // Batıya inen ahşap basamaklar
    const n = 10, w = 4.2 / n; for (let i = 0; i < n; i++) { const h = -(MERD * (i + 1)) / n, a = a0 - i * w; for (let j = 0; j < 3; j++) kasa(S, "akAhsap", Q, a - w + (j * w) / 3 + 0.008, a - w + ((j + 1) * w) / 3 - 0.008, -0.9, 3.7, h - 0.05, h + 0.02, kar(B, 0.82 + 0.1 * ((i * 3 + j) % 4))); kasa(S, "akAhsap", Q, a - 0.03, a, -0.9, 3.7, h + 0.02, h + MERD / n - 0.05, kar(B, 0.55)); } for (const b of [-1.05, 3.7]) { const Y = S.b(ad); for (const d of [0, 0.15]) Y.dort(Q(a0, b + d, -2.9), Q(a0 - 4.4, b + d, -2.9), Q(a0 - 4.4, b + d, -MERD - 0.02), Q(a0, b + d, 0.02), [0, 0, 1, 0, 1, 0.3, 0, 0.7], BYZ); Y.dort(Q(a0, b, 0.02), Q(a0 - 4.4, b, -MERD - 0.02), Q(a0 - 4.4, b + 0.15, -MERD - 0.02), Q(a0, b + 0.15, 0.02), [0, 0, 1, 0, 1, 0.04, 0, 0.04], BYZ); }
    kasa(S, ad, Q, a0 - 0.02, a0 + 0.02, b0 - 0.2, b1 + 0.3, -2.9, -0.02, BYZ); (S.duvarHat ||= []).push([P(a0, b0), P(-6, b0)], [P(a0, b1), P(-6, b1)]);
  }
  function dikilitas() {
    const L = [[0.47, -0.8], [0.47, 0], [0.26, 12.35]], [a, b] = DIK, Y = S.b("akBeton"); for (let j = 1; j < 3; j++) for (let i = 0; i < 4; i++) { const p = (k, [w, h]) => { const [x, y] = [[-1, -1], [1, -1], [1, 1], [-1, 1]][k % 4]; return Q(a + x * w, b + y * w, j === 2 && h > 5 ? (x < 0 ? 12.86 : 12.2) : h); }; Y.dort(p(i, L[j - 1]), p(i + 1, L[j - 1]), p(i + 1, L[j]), p(i, L[j]), [0, 0, 0.28, 0, 0.28, (L[j][1] - L[j - 1][1]) / 4, 0, (L[j][1] - L[j - 1][1]) / 4], BYZ); }
    const w = 0.26; Y.dort(Q(a - w, b - w, 12.86), Q(a + w, b - w, 12.2), Q(a + w, b + w, 12.2), Q(a - w, b + w, 12.86), UV, BYZ); cubuk(S, "akMetal", Q(a, b, 12.4), Q(a, b, 14.2), 0.018, renk("#80878a"), 5); kasa(S, "akBeton", Q, a - 0.8, a + 0.8, b - 0.8, b + 0.8, -0.8, 0.09, BYZ);
  }
  function direkler() {
    const ru = [e[0] * 0.8 - f[0] * 0.6, e[1] * 0.8 - f[1] * 0.6]; // bayrakları açan rüzgâr yönü
    const bay = (a, b, h, en, faz, ayak = -0.3) => { const boy = en / 1.5, n = cep ? 12 : 24, G = Q(a, b, h); S.torna("akMetal", P(a, b), [[en > 2 ? 0.13 : 0.035, Z + ayak], [en > 2 ? 0.055 : 0.028, Z + h + 0.25], [en > 2 ? 0.09 : 0.045, Z + h + 0.28], [0.01, Z + h + 0.4]], 10, renk("#e8e9e6")); ag(S.b("akBayrak"), (i, j) => { const u = i / n, g = en * 0.05 * Math.sin(u * 7 + faz + j * 0.5) * (0.25 + u); return [G[0] + (ru[0] * u * en * 0.93 - ru[1] * g), G[1] + (ru[1] * u * en * 0.93 + ru[0] * g), G[2] - boy + boy * (j / 6) - 0.16 * boy * u * u + 0.04 * boy * Math.sin(u * 5 + faz)]; }, n, 6, B, (i, j) => [i / n, j / 6]); };
    const [a, b] = BYR, y = zem(a, b); kasa(S, "akBeton", Q, a - 0.75, a + 0.75, b - 0.55, b + 0.55, y - 0.4, y + 0.08, GRI); kasa(S, "akBeton", Q, a - 0.28, a + 0.28, b - 0.28, b + 0.28, y, y + 0.3, GRI); bay(a, b, 15.3, 5.3, 0.6, y); cubuk(S, "akMetal", Q(a - 0.6, b, 7.2), Q(a + 0.6, b, 7.2), 0.025, renk("#e8e9e6"), 5);
    bay(-19.3, YOL.b0 + 0.3, 4.6, 1.3, 2, 0); for (const [x, y2] of [[-15.4, YOL.b1 + 0.13], [-12.3, YOL.b1 + 0.13], [-9.3, YOL.b1 + 0.13], [-6.4, YOL.b1 + 0.13], [-15.6, YOL.b0 - 0.13], [-12.2, YOL.b0 - 0.13], [-9.2, YOL.b0 - 0.13], [-6.4, YOL.b0 - 0.13]]) { cubuk(S, "akMetal", Q(x, y2, 0.4), Q(x, y2, 2.5), 0.036, renk("#eeeeea"), 7); cubuk(S, "akMetal", Q(x, y2, 2.42), Q(x + 0.09, y2, 2.42), 0.012, renk("#cfcfca"), 4); }
  }
  // Kuzeydeki açık taş köşk: blok payeler, içbükey beyaz saçak, küçük kubbe
  function cesme() {
    const [a, b] = CES, y = zem(a, b), T = "akTas", TR = renk("#d8c592"), k = (a0, a1, b0, b1, h0, h1, c = TR, ad = T) => kasa(S, ad, Q, a + a0, a + a1, b + b0, b + b1, y + h0, y + h1, c); k(-2.35, 2.35, -1.75, 1.75, -0.5, 0.18, kar(TR, 0.85)); k(-2.05, 2.05, -1.45, 1.45, 0.1, 0.3, kar(TR, 0.9));
    for (const s of [-1, 1]) for (const u of [-1, 1]) k(s * 1.6 - 0.24, s * 1.6 + 0.24, u * 1.05 - 0.24, u * 1.05 + 0.24, 0.3, 2.1); for (const u of [-1, 1]) { k(-1.36, 1.36, u * 1.05 - 0.13, u * 1.05 + 0.13, 0.3, 0.82, kar(TR, 0.95)); k(-1.84, 1.84, u * 1.05 - 0.2, u * 1.05 + 0.2, 1.88, 2.12, kar(TR, 1.03)); } for (const s of [-1, 1]) { k(s * 1.6 - 0.13, s * 1.6 + 0.13, -0.81, 0.81, 0.3, 0.82, kar(TR, 0.95)); k(s * 1.6 - 0.2, s * 1.6 + 0.2, -0.85, 0.85, 1.88, 2.12, kar(TR, 1.03)); }
    const n = 28, KS = [[2.25, 1.7, 2.1], [2.25, 1.7, 2.24], [1.6, 1.2, 2.3], [1.0, 0.85, 2.46], [0.78, 0.72, 2.6]]; ag(S.b("akBeton"), (i, j) => { const t = (i / n) * P2, [w, l, h] = KS[j], q = j < 3 ? 1 / Math.max(Math.abs(Math.cos(t)), Math.abs(Math.sin(t))) : 1, kose = j < 2 && Math.abs(Math.abs(Math.cos(t)) - Math.SQRT1_2) < 0.05 ? 0.08 : 0; return Q(a + w * q * Math.cos(t), b + l * q * Math.sin(t), y + h + kose); }, n, KS.length - 1, BYZ, (i, j) => [i * 0.1, j * 0.12]); S.b("akBeton").dort(Q(a - 2.25, b - 1.7, y + 2.1), Q(a + 2.25, b - 1.7, y + 2.1), Q(a + 2.25, b + 1.7, y + 2.1), Q(a - 2.25, b + 1.7, y + 2.1), [0, 0, 1, 0, 1, 1, 0, 1], kar(BYZ, 0.8));
    S.torna("akBeton", P(a, b), [[0.78, Z + y + 2.58], [0.74, Z + y + 2.78], [0.6, Z + y + 2.98], [0.36, Z + y + 3.12], [0.06, Z + y + 3.18], [0.04, Z + y + 3.4], [0.005, Z + y + 3.45]], 20, BYZ);
    for (let i = 0; i < (cep ? 60 : 130); i++) { const x = (r() * 2 - 1) * 1.2, z = (r() * 2 - 1) * 0.7, t = r() * 3, w = 0.1, h = y + 0.62 + r() * 0.3; S.b("akYaprak").dort(Q(a + x - w * Math.cos(t), b + z - w * Math.sin(t), h), Q(a + x + w * Math.sin(t), b + z - w * Math.cos(t), h + 0.03), Q(a + x + w * Math.cos(t), b + z + w * Math.sin(t), h + 0.06), Q(a + x - w * Math.sin(t), b + z + w * Math.cos(t), h + 0.03), UV, renk(["#48632f", "#5a7739", "#3b5327"][i % 3])); } o.dolu.push(dk(a - 2.2, a + 2.2, b - 1.6, b + 1.6));
  }
  function cevre() {
    // Zakkumlar ve alçak çalılar: yaprak kümeleri
    const cali = (a, b, R, H, ci) => { const y = zem(a, b), n = Math.round((cep ? 300 : 760) * R * R + 80); for (let i = 0; i < n; i++) { const t = r() * P2, u = Math.acos(2 * r() - 1), q = 0.55 + 0.45 * Math.sqrt(r()), x = R * q * Math.sin(u) * Math.cos(t), z = R * q * Math.sin(u) * Math.sin(t), h = H * 0.5 + H * 0.5 * q * Math.cos(u) + 0.05, L = 0.19 + r() * 0.13, w = 0.048 + r() * 0.028, v = r() * P2, g = 0.2 + r() * 0.9, cc = ci && r() < ci, d = [Math.cos(v) * Math.cos(g), Math.sin(v) * Math.cos(g), Math.sin(g)], m = [-Math.sin(v) * w, Math.cos(v) * w], s = cc ? 0.5 : 1, p = [a + x, b + z, y + h], ku = 0.62 + 0.5 * (h / H) * q; S.b("akYaprak").dort(Q(p[0], p[1], p[2]), Q(p[0] + d[0] * L * 0.5 * s + m[0] * (cc ? 1.6 : 1), p[1] + d[1] * L * 0.5 * s + m[1] * (cc ? 1.6 : 1), p[2] + d[2] * L * 0.5 * s), Q(p[0] + d[0] * L * s, p[1] + d[1] * L * s, p[2] + d[2] * L * s), Q(p[0] + d[0] * L * 0.5 * s - m[0], p[1] + d[1] * L * 0.5 * s - m[1], p[2] + d[2] * L * 0.5 * s), UV, kar(renk(cc ? "#d8a4a4" : ["#5a7a3a", "#4b6a30", "#6b8a46", "#3f5b2a"][i % 4]), ku)); } };
    cali(5.6, -8.4, 1.25, 2.0, 0.09); cali(9.6, -6.2, 1.1, 1.7, 0.08); for (const [a, b, q, h] of [[-4.6, -7.4, 0.5, 0.75], [-2.5, -8.4, 0.45, 0.6], [-0.4, -8.7, 0.45, 0.65], [1.8, -8.5, 0.42, 0.55], [-6.7, -3.4, 0.5, 1.0], [-15.7, -3, 0.6, 1.0]]) cali(a, b, q, h, 0.03); cali(-21.8, -5.4, 1.0, 1.3, 0);
    // Tel çit: beyaz betonarme direkler
    let on = null; for (let k = 0; k <= 22; k++) { const t = -1.0 + (k / 22) * 2.0, p = P(-5 + 27 * Math.cos(t), 27 * Math.sin(t)), y = S.h(...p); kasa(S, "akBeton", (x, z, h) => [p[0] + x, p[1] + z, h], -0.05, 0.05, -0.05, 0.05, y - 0.3, y + 1.55, GRI); if (on) for (const h of [0.2, 0.55, 0.9, 1.2, 1.45]) cubuk(S, "akMetal", [...on.p, on.y + h], [...p, y + h], 0.008, renk("#9aa19e"), 3); on = { p, y }; }
    // Verici kuleleri (kafes direk)
    for (const [a, b, H, w] of [[24, 26, 24, 0.85], [31, 9, 15, 0.45]]) { const p = P(a, b), y = S.h(...p), nk = (k, h) => { const s = w * (1 - (0.55 * h) / H), t = (k * P2) / 3; return [p[0] + s * Math.cos(t), p[1] + s * Math.sin(t), y + h]; }, n = Math.round(H / 1.5); for (let k = 0; k < 3; k++) { cubuk(S, "akMetal", nk(k, -0.4), nk(k, H), 0.035, renk("#9a5b55"), 4); for (let j = 0; j < n; j++) { cubuk(S, "akMetal", nk(k, (j * H) / n), nk(k + 1, ((j + 1) * H) / n), 0.016, renk("#8d9496"), 3); cubuk(S, "akMetal", nk(k, (j * H) / n), nk(k + 1, (j * H) / n), 0.014, renk("#8d9496"), 3); } } cubuk(S, "akMetal", [...p, y + H - 1], [...p, y + H + 2.4], 0.03, GRI, 4); }
    // Aydınlatma direkleri
    for (const [a, b] of [[-26, 9.4], [14.4, 8.6], [15, -9.5]]) { const p = P(a, b), y = S.h(...p); cubuk(S, "akMetal", [...p, y - 0.2], [...p, y + 3.6], 0.045, renk("#c9cdcc"), 6); for (const s of [-1, 1]) { cubuk(S, "akMetal", [...p, y + 3.6], [p[0] + s * 0.5, p[1], y + 3.7], 0.02, renk("#c9cdcc"), 4); kasa(S, "akMetal", (x, z, h) => [p[0] + x, p[1] + z, h], s * 0.5 - 0.2, s * 0.5 + 0.2, -0.09, 0.09, y + 3.68, y + 3.76, renk("#e6e8e6")); } }
  }
  // Kuzey ufkunda Karadeniz: tepe yaklaşık 217 m, kıyı kabaca 8 km uzakta; görüş açısı buna göre
  function deniz() {
    const R = 5200, n = 60, y0 = Z - R * 0.05, y1 = Z - R * 0.0045, Y = S.b("akDeniz"), k = (i) => 0.05 + (i / n) * 2.55; for (let i = 0; i < n; i++) { const a = k(i), b = k(i + 1); Y.dort([R * Math.cos(a), R * Math.sin(a), y0], [R * Math.cos(b), R * Math.sin(b), y0], [R * Math.cos(b), R * Math.sin(b), y1], [R * Math.cos(a), R * Math.sin(a), y1], [i / n, 0, (i + 1) / n, 0, (i + 1) / n, 1, i / n, 1], B); }
  }
}
