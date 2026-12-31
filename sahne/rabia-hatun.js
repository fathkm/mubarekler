// RABİA HATUN KÜMBETİ (Erzurum): yuvarlak yüksek kaide üstünde on iki kenarlı taş gövde, silmeli kör kemerler, yüksekte kapı, koyu renk dikişli sac külah.
// Dayanak: Wikimedia Commons'taki yedi serbest lisanslı fotoğraf. Yayımlanmış ölçü bulunamadı: çap OpenStreetMap'ten (r 4,1 m), yükseklikler fotoğraf oranlarından tahmindir.
// Yüzler k: 0 kapı (kuzey), saat yönünde otuzar derece; pencereler 2, 4 ve 10. yüzlerde.
import { renk, B } from "./yapi.js";
import { rasgele } from "./dokular.js";
import { cubuk } from "./hudayi.js";
import { yum } from "./bursa-ortak.js";
import { tasDuvar, duzM, silM, ag, ot } from "./uc-kumbetler-orgu.js";
import { seritTuval, kusakYol } from "./hudavend-hatun-oyma.js";
import { T_, Mt } from "./bursevi-hayrani-doku.js";
import { takim, sirala } from "./tahir-zuhre-orgu.js";
import { PI, kar, der, kuzeyIsik, malzeme, oymaM, yayF, yayN, halka, kaval, dikD, kanat, aralikAc, profil } from "./cimcime-ortak.js";
import { sokakK, agacKoy } from "./cevre-k.js";

// h: gövde altındaki silmenin üstünden metre. UST: kapı önündeki teras, ALT: doğudaki yol
const A = { AP: 3.82, R: 3.955, UST: -1.55, ALT: -3.25, SPR: 2.72, KW: 0.88, KH: 0.86, CIK: 4.78, SAC: 5.4, RSAC: 4.28, TEP: 11.3 }, s2 = A.AP * Math.tan(PI / 12), DR = PI / 6;
const R = { tas: T_(["#8c8375", "#877d6e", "#928979", "#827869", "#8f8677", "#8a8072", "#958c7d"]), koyu: T_(["#716859", "#797160", "#696051"]), pembe: T_(["#948876", "#9a8e7a"]), kaide: T_(["#857b6c", "#7b7262", "#918675", "#72685b"]), yeni: T_(["#a39782", "#988d77", "#ada18b", "#8e836f"]), siva: T_(["#ada592", "#a39b88"]), derz: renk("#b2a999"), silme: T_(["#857a67", "#8f846e", "#776e5e"]), cati: renk("#434549"), kapi: renk("#5e3e2c"), demir: renk("#6f8078"), beton: T_(["#c9bea4", "#c0b59b", "#d2c8b0"]), merdiven: T_(["#7b756f", "#6e6762", "#847d76", "#7b746d"]) };
const mlz = (cep) => malzeme("rb", cep, () => ({ rbSac: Mt({ roughness: 0.62, metalness: 0.05 }), rbOyma: oymaM(seritTuval(["orgu", "gecme"], cep ? 128 : 256, cep ? 512 : 1024, 611), cep) }));

export function rabiaHatun(S) {
  const C = [0, 0], g = S.ham(0, 0) + 2.35, r = rasgele(611), cep = !!S.cep, P = (a, b) => [C[0] + a, C[1] + b], W = (a, b, h) => [...P(a, b), g + h], Q = (a0, a1, b0, b1) => dikD(P, a0, a1, b0, b1);
  const DU = { x: 3.5, b1: 12.5, a1: -15, gx: 3.1, gb: -10.5 }, yuksek = (a, b) => (b > 3.4 ? a < DU.x && b < DU.b1 : a < (b > 2 ? 2.3 : DU.gx - 0.1));
  const yer = (a, b, h) => { const q = Math.hypot(a, b), us = A.UST - 0.02 * Math.max(0, b - 5) + 0.05 * Math.max(0, -a - 6), al = A.ALT + 0.03 * Math.max(0, b - 4), k = b < DU.gb - 0.9 ? 1 - yum(-3.5, 3.4, a) : yuksek(a, b) ? 1 : 0, z = g + al + (us - al) * k; return z + (h - z) * yum(14, 34, q); };
  const o = {
    A, C, g, P, W, T: P, yer, serbest: (x, y) => (Math.hypot(x, y) < 4.35 ? false : undefined), merkez: C, yari: 6.5, on: [0, 1], tepe: A.TEP - A.ALT, vakit: "ogle", yama: { m: [0, 2], y: 17 }, dolu: [Array.from({ length: 24 }, (_, i) => P(4.1 * Math.cos((i / 12) * PI), 4.1 * Math.sin((i / 12) * PI)))], engeller: [], sil: (b) => Math.hypot(...b.m) < 7,
    alan: [["toprak", Q(-22, DU.x - 0.2, -14, DU.b1)], ["cim", Q(-22, DU.x - 0.2, -14, DU.b1)]], agac: [],
    bakis: { u: [0.42, 0.907], e: 0.04, d: 23 }, yuru: [6, 14, 5, 7], icMalzeme: () => mlz(S.cep)
  };
  const bos = (x, y) => { const q = Math.hypot(x, y); return q < 20 || (q < 40 && (0.42 * x + 0.907 * y) / q > 0.6); };
  o.ziyaret = () => [
    { yol: [W(10, 18, 0.6), W(6.8, 13.5, -0.4)], bak: W(0, 0, 3.6), ad: "Rabia Hatun Kümbeti", yazi: "Kesme taştan, on iki kenarlı bir kümbet. Yuvarlak ve yüksek bir kaidenin üstünde durur. Kitabesi bulunmadığından yapım yılı kesin bilinmez." },
    { yol: [W(8.6, 4, -1.2), W(8.8, 0.4, -1)], bak: W(2.6, -0.3, 1.2), ad: "Doğu yüzleri", yazi: "Gövdede üç pencere vardır; ikisi bu yandadır. Kaidenin alt sıralarındaki küçük, açık renk taşlar onarımda konmuştur. Üstteki iri taşlar daha eskidir." },
    { yol: [W(-2.8, 9.2, 1), W(-1.6, 7.4, 1.6)], bak: W(-0.7, 3.6, 2.3), ad: "Kör kemerler", yazi: "On iki yüzün her birini hafif sivri bir kemer çerçeveler. Kemerin yuvarlak silmesi iki yanda sütunce gibi aşağı iner. Kimi parçalar ip gibi burularak oyulmuştur." },
    { yol: [W(-1.4, 6.4, 1.2), W(-1, 5.7, 1.4)], bak: W(-0.62, 3.8, 1.2), ad: "Geçme bezeme", yazi: "Kapının sağındaki koyu taşlarda birbirine dolanan geçme oymalar vardır. Çevredeki sade taşlardan ayrıldıkları için hemen göze çarparlar." },
    { yol: [W(3.4, 11, 0), W(4.2, 13, 0)], bak: W(0, 2, 6), ad: "Külah", yazi: "Üstünü bugün koyu renkli, dikişli bir sac külah örter. Saçağın altındaki dökülmüş yerler eski sıvadan kalmadır." },
    { yol: [W(1.4, 7.6, 0.2), W(0.2, 6.6, 0.3)], bak: W(0, 3.8, 1.2), ad: "Kapının önünde", yazi: "Kapı yerden yüksektedir, iki yandan basamakla çıkılır. İçeriden fotoğraf bulamadığımız için ziyaret burada biter. Burada sessizce Fâtiha okunur." }
  ];
  o.insan = () => [[0.3, 6.6, S.h(0.3, 6.6), [0, 3], "dua", cep ? "ceketli" : "hanim", 1], [7.2, 8.4, S.h(7.2, 8.4), [2, 2], "bagli", "amca"]];
  o.yap = () => { aralikAc(S, o, bos); kaide(); govde(); ust(); kulah(); merdiven(); cevre(); };
  const T = takim(S, "rb", { r, L: R.tas, dz: R.derz }), { Y, sec, pano, yanlar, kutu } = T, MY = (k) => duzM(C, k * DR, A.AP, g), I = (k) => kuzeyIsik(k * DR, 1.05), leke = (k, u, h) => (0.95 + 0.07 * Math.sin(u * 2.1 + k * 2) * Math.sin(h * 1.6 + k)) * (1 - 0.16 * Math.exp(-Math.max(0, h) / 0.35));
  const tas = (z) => { const q = z(); return q < 0.03 ? sec(R.koyu, z) : q < 0.09 ? sec(R.pembe, z) : sec(R.tas, z); }, uvK = (x0, x1, y0, y1) => (u, h) => [(u - x0) / (x1 - x0), (h - y0) / (y1 - y0)];

  function kaide() {
    const M = silM(C, 0, 4.0, g), M2 = silM(C, 0, 4.1, g), t = 2 * PI * 4; tasDuvar(Y("Tas"), M, [-1.95, -1.52, -1.06, -0.6, -0.12], () => [0, t], { r, don: true, en: [0.45, 1.05], g: 0.007, dd: 0.02, derz: R.derz, kal: (j, z) => (z() - 0.6) * 0.03, renk: (j, z, u, h) => kar(z() < 0.55 ? sec(R.kaide, z) : tas(z), (0.88 + z() * 0.17) * kuzeyIsik(-u / 4, 1.05)) });
    tasDuvar(Y("Tas"), M2, sirala(-3.9, -1.93, 0.245), () => [0, 2 * PI * 4.1], { r, don: true, en: [0.28, 0.6], g: 0.007, dd: 0.016, derz: kar(R.derz, 1.05), renk: (j, z, u) => kar(sec(R.yeni, z), (0.84 + z() * 0.24) * kuzeyIsik(-u / 4.1, 1.05)) }); halka(Y("Duz"), C, 4.0, g, [[-1.95, 0.1, 0.8], [-1.93, 0.1, 1], [-1.91, 0, 1.05]], R.yeni, { cep });
    // Gövde altındaki silme: on iki kenarlı ince tabla, altında yuvarlak kaideye geçiş
    halka(Y("Duz"), C, 4.0, g, [[-0.16, 0, 0.6], [-0.13, 0.05, 0.8], [-0.08, 0.06, 0.8], [-0.05, 0.12, 0.7]], R.koyu, { cep, tohum: 3 });
    for (let k = 0; k < 12; k++) { const M3 = MY(k), K = [[-0.06, 0.1, 0.7], [-0.055, 0.24, 0.9], [-0.01, 0.25, 1.1], [0.012, 0.2, 1.15], [0.03, 0, 1]]; for (let i = 1; i < K.length; i++) { const f = (d) => (A.AP + d) * Math.tan(PI / 12), [h0, d0] = K[i - 1], [h1, d1, z] = K[i]; for (let j = 0; j < 3; j++) { const x = (t2, d) => f(d) * (-1 + (2 * t2) / 3); Y("Duz").dort(M3(x(j, d0), h0, d0), M3(x(j + 1, d0), h0, d0), M3(x(j + 1, d1), h1, d1), M3(x(j, d1), h1, d1), [j * 0.2, h0 / 4, j * 0.2 + 0.18, h0 / 4, j * 0.2 + 0.18, h1 / 4 + 0.02, j * 0.2, h1 / 4 + 0.02], kar(R.silme[(k + j * 2) % 3], z * I(k) * 0.95)); } } }
  }
  // Burma sütunce parçası
  const burma = (M, x, h0, h1, q, c) => ag(Y("Duz"), (i, j) => { const f = (PI * i) / 16, h = h0 + ((h1 - h0) * j) / 14, w = q * (1.12 + 0.16 * Math.cos(5 * f + h * 26)); return M(x - w * Math.cos(f), h, w * Math.sin(f)); }, 16, 14, (i, j) => kar(c, 0.75 + 0.35 * Math.cos(5 * ((PI * i) / 16) + (h0 + ((h1 - h0) * j) / 14) * 26)), (i, j) => [i * 0.008, j * 0.01]);
  const PEN = [2, 4, 10], pw = 0.31, pa = 0.2, pu = 1.24, kw = 0.44, ka = 0.3, ku = 2.56;
  function govde() {
    const H = sirala(0.02, 3.88, 0.352), z2 = rasgele(77);
    for (let k = 0; k < 12; k++) {
      const M = MY(k), pen = PEN.includes(k), kp = !k, dl = pen ? [{ u0: -pw, u1: pw, alt: pa, ust: () => pu }] : kp ? [{ u0: -kw, u1: kw, alt: ka, ust: () => ku }] : [];
      tasDuvar(Y("Tas"), M, H, () => [-s2, s2], { r, en: [0.34, 0.85], g: 0.005, dd: 0.012, delik: dl, derz: R.derz, kal: () => (r() - 0.5) * 0.012, renk: (j, z, u, h) => kar(h > 3.5 && z() < 0.4 ? sec(R.pembe, z) : tas(z), (0.9 + z() * 0.13) * I(k) * leke(k, u, h)) });
      // Çift silmeli sivri kör kemer
      const c = (i) => kar(R.silme[(k * 2 + ((i / 5) | 0)) % 3], 1.32 * I(k)), n = cep ? 18 : 32; profil(Y("Duz"), M, [[-A.KW, 0.2], ...yayN(A.KW, A.KH, A.SPR, 0.2, n), [A.KW, 0.2]], kaval(0.115, cep ? 6 : 9).map(([e, d, t]) => [e, d + 0.006, t]), c); if (!cep) profil(Y("Duz"), M, [[-A.KW + 0.13, 0.2], ...yayN(A.KW - 0.13, A.KH - 0.12, A.SPR, 0.2, n), [A.KW - 0.13, 0.2]], [[-0.025, 0, 0.6], [-0.02, 0.025, 0.85], [0.015, 0.035, 1], [0.03, 0, 0.75]], c);
      for (const e of [-1, 1]) { const x = e * A.KW; kutu("rbDuz", M, x, 0.03, 0.22, 0.09, -0.02, 0.12, c(1)); kutu("rbDuz", M, x, 0.12, 0.19, 0.08, -0.02, 0.1, c(6)); const q = z2(), sg = kp && e > 0; if (sg || q < 0.4) burma(M, x, 0.2, 0.52 + q * 0.3, 0.09, kar(R.koyu[k % 3], 1.25 * I(k))); if (sg) { burma(M, x, 0.58, 1.0, 0.09, kar(R.koyu[1], 1.3 * I(k))); burma(M, x, 2.3, 2.7, 0.09, kar(R.koyu[0], 1.3 * I(k))); } else if (q > 0.75) burma(M, x, 1.5, 2.1, 0.09, c(3)); }
      if (pen) { yanlar("rbTas", M, dikD((u, h) => [u, h], -pw, pw, pa, pu).concat([[-pw, pa]]), 0, -0.42, kar(R.tas[1], 0.7)); kutu("rbKara", M, 0, pa, 0.7, 1.1, -0.44, -0.42); for (const [x, y, w, b, d] of [[0, pu, 0.86, 0.12, 0.05], [0, pu + 0.12, 0.98, 0.05, 0.08], [-pw - 0.06, pa, 0.12, pu - pa, 0.035], [pw + 0.06, pa, 0.12, pu - pa, 0.035], [0, pa - 0.1, 0.92, 0.1, 0.05]]) kutu("rbDuz", M, x, y, w, b, -0.02, d, kar(R.silme[(x > 0) + 0], (y < 0.15 ? 1.15 : 0.95) * I(k)));
        for (let i = 0; i < 6; i++) cubuk(S, "rbDemir", M(-pw + 0.04 + i * 0.108, pa, -0.12), M(-pw + 0.04 + i * 0.108, pu, -0.12), 0.011, R.demir, 5); for (let i = 0; i < 8; i++) cubuk(S, "rbDemir", M(-pw, pa + 0.05 + i * 0.135, -0.11), M(pw, pa + 0.05 + i * 0.135, -0.11), 0.011, R.demir, 5); for (const e of [-1, 1]) kutu("rbDemir", M, e * (pw - 0.02), pa, 0.04, pu - pa, -0.3, -0.26, kar(R.demir, 1.1)); }
      if (kp) kapi(M);
    }
  }
  function kapi(M) {
    const i0 = I(0), d = -0.24; yanlar("rbTas", M, [[-kw, ka], [-kw, ku], [kw, ku], [kw, ka]], 0, d - 0.05, kar(R.koyu[1], 1.1 * i0)); kanat(T, "rbAhsap", M, -kw, kw, ka, ku, d, kar(R.kapi, 1.2 * i0), [-1, 1].flatMap((e) => [[e * 0.2, ka + 0.1, 0.33, 0.52], [e * 0.2, ka + 0.72, 0.33, 0.88], [e * 0.2, ka + 1.7, 0.33, 0.44]])); for (const e of [-1, 0, 1]) kutu("rbAhsap", M, e * (kw - 0.03), ka, 0.055, ku - ka, d - 0.01, d + 0.035, kar(R.kapi, 1.1 * i0)); cubuk(S, "rbDemir", M(-0.36, 1.35, d), M(-0.36, 1.35, d + 0.07), 0.02, renk("#c9c4b8"), 8);
    kutu("rbDuz", M, 0, ka - 0.14, 1.12, 0.14, d - 0.05, 0.07, kar(R.pembe[1], 1.3 * i0));
    // Geçmeli koyu taşlar, kapının sağında
    const cz = kar(R.koyu[1], 1.05 * i0); kusakYol(Y("Oyma"), M, [[0.71, 0.28], [0.71, 1.28]], 0.2, 0.014, 0, 2, cz); kusakYol(Y("Oyma"), M, [[0.71, 2.3], [0.71, 2.72]], 0.2, 0.014, 1, 2, cz);
    // Levhalar ve lamba. Kapı üstündeki metal levhanın yalnız okunan satırı yazıldı
    const p = M(0, 0, 0.01); S.levha("RABİA HATUN TÜRBESİ", [p[0], p[1]], [0, 1], g + 3.0, 0.42, 0.22, "#4f5f5b", "#1d2624"); const q = M(0, 0, d + 0.02); S.levha("RABİA HATUN TÜRBESİ", [q[0], q[1]], [0, 1], g + 2.16, 0.46, 0.24, "#6d5228", "#2b1c10"); S.torna("rbDuz", M(0, 0, 0.1).slice(0, 2), [[0.02, g + 2.72], [0.11, g + 2.71], [0.125, g + 2.67], [0.1, g + 2.62], [0.01, g + 2.6]], 14, renk("#d9d6cb"));
  }
  function ust() {
    // Kemerlerin üstü: pembemsi sıra, sonra yer yer dökülmüş sıva
    const H = [3.88, 4.26], z = rasgele(41); for (let k = 0; k < 12; k++) { const M = MY(k); tasDuvar(Y("Tas"), M, H, () => [-s2, s2], { r, en: [0.45, 0.95], g: 0.005, dd: 0.01, derz: R.derz, renk: (j, y) => kar(y() < 0.6 ? sec(R.pembe, y) : sec(R.tas, y), (0.9 + y() * 0.2) * I(k)) }); tasDuvar(Y("Tas"), M, [4.26, 4.53, A.CIK], () => [-s2, s2], { r, en: [0.5, 1], g: 0.004, dd: 0.008, derz: R.derz, renk: (j, y) => kar(sec(R.silme, y), (0.9 + y() * 0.2) * I(k)) });
      // Sıva katmanı: alt kenarı düzensiz
      const n = cep ? 26 : 48; let kc = 0; const L = Array.from({ length: n + 1 }, (_, i) => { const u = -s2 + (2 * s2 * i) / n, a = u + k * 2 * s2; if (z() < 0.35) kc = (z() - 0.5) * 0.17; return [u, Math.min(A.CIK - 0.02, 4.47 + 0.17 * Math.sin(a * 1.1) + 0.1 * Math.sin(a * 2.9 + 1) + kc + (z() - 0.5) * 0.05)]; }); for (let i = 0; i < n; i++) Y("Duz").dort(M(...L[i], 0.022), M(...L[i + 1], 0.022), M(L[i + 1][0], A.CIK, 0.022), M(L[i][0], A.CIK, 0.022), [L[i][0] / 4, L[i][1] / 4, L[i + 1][0] / 4, L[i + 1][1] / 4, L[i + 1][0] / 4, A.CIK / 4, L[i][0] / 4, A.CIK / 4], kar(R.siva[k % 2], 0.92 * I(k))); yanlar("rbDuz", M, L, 0.022, 0, kar(R.koyu[0], 0.9 * I(k)));
      // İnce çıkıntı ve üstündeki düz sıra
      const f = (d) => (A.AP + d) * Math.tan(PI / 12), K = [[A.CIK - 0.01, 0.02, 0.6], [A.CIK, 0.07, 0.75], [A.CIK + 0.05, 0.08, 1.05], [A.CIK + 0.07, 0.04, 1.1], [A.SAC + 0.05, 0.035, 1]]; for (let i = 1; i < K.length; i++) { const [h0, d0] = K[i - 1], [h1, d1, t] = K[i]; for (let j = 0; j < 3; j++) { const x = (q, d) => f(d) * (-1 + (2 * q) / 3); Y("Duz").dort(M(x(j, d0), h0, d0), M(x(j + 1, d0), h0, d0), M(x(j + 1, d1), h1, d1), M(x(j, d1), h1, d1), [x(j, 0) / 4, h0 / 4, x(j + 1, 0) / 4, h0 / 4, x(j + 1, 0) / 4, h1 / 4, x(j, 0) / 4, h1 / 4], kar(R.siva[(j + k) % 2], t * (0.86 + ((j * 7 + k * 3) % 5) * 0.035) * I(k))); } }
      for (let i = 0; i < (cep ? 2 : 5); i++) { const u = (z() - 0.5) * 1.7, w = 0.02 + z() * 0.05; Y("Duz").dort(M(u, A.SAC - 0.25 - z() * 0.3, 0.043), M(u + w, A.SAC - 0.3 - z() * 0.25, 0.043), M(u + w, A.SAC, 0.043), M(u, A.SAC, 0.043), [0, 0, 0.02, 0, 0.02, 0.1, 0, 0.1], kar(R.koyu[1], 1.15 * I(k))); }
    }
  }
  function kulah() {
    const c = R.cati, N = 12, ke = (q, i, h) => { const f = PI / 12 + i * DR, z = q / Math.cos(PI / 12); return [C[0] + z * Math.sin(f), C[1] + z * Math.cos(f), g + h]; }, r1 = A.RSAC, h1 = A.SAC + 0.02, h2 = h1 + 0.15, or = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
    for (let i = 0; i < N; i++) { const a = (q, h) => ke(q, i + 1, h), b = (q, h) => ke(q, i, h), kz = kuzeyIsik((i + 1) * DR, 0.35); Y("Sac").dort(a(3.7, h1), b(3.7, h1), b(r1, h1), a(r1, h1), [0, 0, 0.5, 0, 0.5, 0.1, 0, 0.1], kar(c, 0.5)); Y("Sac").dort(a(r1, h1), b(r1, h1), b(r1 + 0.02, h2), a(r1 + 0.02, h2), [0, 0, 0.5, 0, 0.5, 0.05, 0, 0.05], kar(c, 0.75 * kz));
      const tp = 0.07, ha = A.TEP - 0.1; for (let j = 0; j < 7; j++) { const t0 = j / 7, t1 = (j + 1) / 7, p = [or(a(r1 + 0.02, h2), a(tp, ha), t0), or(b(r1 + 0.02, h2), b(tp, ha), t0), or(b(r1 + 0.02, h2), b(tp, ha), t1), or(a(r1 + 0.02, h2), a(tp, ha), t1)]; Y("Sac").dort(...p, [i * 0.3, t0, i * 0.3 + 0.5, t0, i * 0.3 + 0.5, t1, i * 0.3, t1], kar(c, (0.94 + r() * 0.1) * kz)); if (j && j < 6) cubuk(S, "rbSac", or(p[0], p[1], 0.02), or(p[0], p[1], 0.98), 0.012, kar(c, 0.85 * kz), 4); }
      cubuk(S, "rbSac", a(r1 + 0.03, h2), a(tp, ha), 0.028, kar(c, 1.6 * kz), 6); for (const t of [0.25, 0.5, 0.75]) cubuk(S, "rbSac", or(a(r1 + 0.03, h2 + 0.01), b(r1 + 0.03, h2 + 0.01), t), or(a(tp, ha), b(tp, ha), t), 0.017, kar(c, 1.5 * kz), 4); cubuk(S, "rbSac", a(r1 + 0.03, h2), b(r1 + 0.03, h2), 0.02, kar(c, 1.2 * kz), 5); }
    S.torna("rbSac", C, [[0.1, g + A.TEP - 0.18], [0.09, g + A.TEP - 0.06], [0.03, g + A.TEP], [0.022, g + A.TEP + 0.28], [0.055, g + A.TEP + 0.33], [0.055, g + A.TEP + 0.39], [0.015, g + A.TEP + 0.45], [0.002, g + A.TEP + 0.6]], 12, kar(c, 1.5));
  }
  function merdiven() {
    // Kapı önünde iki yana inen, taşları aşınmış basamak kütlesi
    const M = MY(0), n = 7, h0 = -0.18, dh = (h0 - A.UST) / n; for (let i = 0; i < n; i++) { const top = h0 - i * dh, w = 0.68 + i * 0.235, x0 = 0.1 - w, x1 = 0.1 + w, D = 0.98 + (i > 4 ? 0.05 : 0), z = [x0]; while (z.at(-1) < x1 - 0.7) z.push(z.at(-1) + 0.35 + r() * 0.4); z.push(x1); for (let j = 1; j < z.length; j++) kutu("rbTas", M, (z[j - 1] + z[j]) / 2, top - dh, z[j] - z[j - 1] - 0.012, dh - 0.008, 0, D - r() * 0.05, kar(sec(R.merdiven), (0.9 + r() * 0.3) * I(0) * 0.9)); }
    kutu("rbDuz", M, 0.1, h0, 1.25, 0.1, 0, 1.06, kar(R.koyu[1], 1.15 * I(0)));
  }
  function cevre() {
    const beton = (a, b, h0, h1, en, c = R.beton) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n = Math.max(1, Math.round(L / 2.4)); for (let i = 0; i < n; i++) { const m = ((i + 0.5) * L) / n, p = [a[0] + u[0] * m, a[1] + u[1] * m], q = (h1 - h0) / 5; for (let j = 0; j < 5; j++) S.kutu("rbDuz", p, u, g + h0 + j * q, L / n - 0.004, en + (j % 2) * 0.006, q, kar(c[(i + j) % c.length], (0.9 + r() * 0.12) * (Math.abs(u[0]) > 0.5 ? 1.5 : 1.05)), 0.95); S.kutu("rbDuz", p, u, g + h1, L / n - 0.004, en + 0.03, 0.05, kar(c[i % c.length], 1.08), 0.9); } };
    beton([DU.x, 5.4], [DU.x, DU.b1], -4.1, A.UST + 0.12, 0.26); beton([DU.x, DU.b1], [DU.a1, DU.b1], -4.1, A.UST + 0.1, 0.26);
    // Yoldan terasa çıkan taş basamaklar
    for (let i = 0; i < 7; i++) S.kutu("rbTas", [DU.x + 0.56, 7 - i * 0.32], [1, 0], g + A.ALT - 0.3, 0.95, 0.33, 0.3 + ((A.UST - A.ALT) * (i + 1)) / 7, kar(sec(R.merdiven), 1.2), 0.9); S.kutu("rbTas", [DU.x + 0.56, 4.2], [1, 0], g + A.ALT - 0.3, 0.95, 1.5, A.UST - A.ALT + 0.3, kar(R.merdiven[2], 1.1), 0.9); tasDuvar(Y("Tas"), (u, h, d = 0) => [DU.x + 1.045 + d, u, g + h], [A.ALT - 0.3, ...sirala(A.ALT, A.UST, (A.UST - A.ALT) / 7)], (h) => { const i = Math.ceil(((h - A.ALT) / (A.UST - A.ALT)) * 7 - 1e-6) - 1; return [3.45, i < 1 ? 7.165 : 7.165 - i * 0.32]; }, { r, en: [0.35, 0.8], g: 0.006, dd: 0.004, derz: R.derz, renk: (j, z) => kar(sec(R.merdiven, z), 1 + z() * 0.25) }); beton([DU.x + 0.1, 3.4], [2.4, 3.4], -4.1, A.UST - 0.02, 0.3, R.kaide);
    // Teras kenarındaki yay bordür
    for (let i = 0; i < 22; i++) { const f = der(-118 + (i + 0.5) * 6.7), q = 5.7; S.kutu("rbDuz", P(q * Math.sin(f), q * Math.cos(f)), [Math.cos(f), -Math.sin(f)], g + A.UST - 0.1, 0.655, 0.16, 0.24, kar(R.beton[i % 3], 0.95), 0.9); }
    // Güneye uzanan taş duvar ve ucundaki kubbeli niş
    const F = (u, h, d = 0) => [DU.gx + d, u, g + h]; tasDuvar(Y("Tas"), F, sirala(-4, -1.62, 0.3), () => [DU.gb + 0.9, -2.4], { r, en: [0.4, 0.9], g: 0.007, dd: 0.016, derz: R.derz, renk: (j, z) => kar(z() < 0.12 ? sec(R.siva, z) : sec(R.kaide, z), 0.95 + z() * 0.3) }); S.kutu("rbTas", [DU.gx - 0.2, (DU.gb - 1.5) / 2], [0, 1], g - 1.62, -2.4 - DU.gb - 0.9, 0.5, 0.12, kar(R.kaide[2], 1.2), 0.9);
    { const G = (u, h, d = 0) => F(DU.gb + u, h, d + 0.25), f = yayF(0.5, 0.55, -1.75, 0.3), z = -1.15, tr = (j, y) => kar(sec(R.kaide, y), 1 + y() * 0.28); tasDuvar(Y("Tas"), G, sirala(-4, z, 0.3), () => [-0.95, 0.95], { r, en: [0.3, 0.6], g: 0.006, dd: 0.014, derz: R.derz, renk: tr, delik: [{ u0: -0.5, u1: 0.5, alt: -3.1, ust: f }] }); const N = [[-0.5, -3.1], ...yayN(0.5, 0.55, -1.75, 0.3, 16), [0.5, -3.1]]; yanlar("rbTas", G, [...N, N[0]], 0, -0.4, kar(R.kaide[1], 0.8)); pano("rbTas", G, N, -0.4, kar(R.kaide[2], 0.75)); kutu("rbKara", G, 0, -2.5, 0.16, 0.24, -0.41, -0.385);
      for (const e of [-1, 1]) tasDuvar(Y("Tas"), (u, h, d = 0) => [DU.gx - 0.6 - u * e, DU.gb + e * (0.95 + d), g + h], sirala(-4, z, 0.3), () => [-0.85, 0.85], { r, en: [0.3, 0.6], g: 0.006, dd: 0.014, derz: R.derz, renk: tr }); tasDuvar(Y("Tas"), (u, h, d = 0) => [DU.gx - 1.45 - d, DU.gb - u, g + h], sirala(-2.4, z, 0.3), () => [-0.95, 0.95], { r, en: [0.3, 0.6], g: 0.006, dd: 0.014, derz: R.derz, renk: tr }); S.kutu("rbTas", [DU.gx - 0.6, DU.gb], [0, 1], g + z, 2.06, 1.86, 0.12, kar(R.kaide[0], 1.2), 0.85); S.torna("rbTas", [DU.gx - 0.6, DU.gb], Array.from({ length: 9 }, (_, i) => { const t = (i / 8) * (PI / 2); return [Math.max(0.01, 0.9 * Math.cos(t)), g + z + 0.12 + 0.6 * Math.sin(t)]; }), 20, kar(R.kaide[2], 1.1)); }
    // Dağınık taşlar ve sararmış ot
    for (let i = 0; i < (cep ? 6 : 14); i++) { const a = 4.6 + r() * 2.2, b = -9 + r() * 20, p = P(a, b), w = 0.12 + r() * 0.3; if (b < 7.4 && b > 3 && a < 5.2) continue; S.kutu("rbTas", p, [Math.cos(i), Math.sin(i)], S.h(...p) - 0.05, w * 1.5, w, w * 0.7, kar(sec(R.kaide), 1.2), 0.9); } const K = ["#8f8a55", "#7c8048", "#a59a66"].map((v) => renk(v)); for (let i = 0; i < (cep ? 40 : 150); i++) { const p = r() < 0.4 ? P(DU.x + 0.25 + r() * 1.2, -8 + r() * 20) : P(-8 + r() * 11, 5.9 + r() * 6); if (p[0] > DU.x && p[1] > 3 && p[1] < 7.4) continue; ot(Y("Ot"), [...p, S.h(...p)], 0.08 + r() * 0.14, r, K, 5); }
  }
  // Terasın sağındaki sararan ince ağaçlar ve altlarındaki yapraklar
  { const once = o.yap; o.yap = () => { once(); const A2 = sokakK(S, 514); agacKoy(S, [[-8.6, 1.4, 0.55, "badem"], [-9.8, 4.4, 0.6, "gurgen"], [-11.6, 1.8, 0.72, "gurgen"], [-9.4, -3.8, 0.66, "badem"], [-13.4, 5.2, 0.7, "gurgen"], [-12.4, -5.6, 0.62, "gurgen"], [-15.2, 1.2, 0.74, "badem"], [-7.8, -8.6, 0.5, "gurgen"], [-17.2, -3, 0.66, "gurgen"]].map(([a, b, k, t]) => ["cinar", P(a, b), k, t])); A2.yaprak(P, 700, (q) => [-19 + q() * 14, -10 + q() * 19], ["#b08a34", "#c9a548", "#8c6a2c", "#9a8a40"], { boy: 0.1, disi: (a, b) => Math.hypot(a, b) < 6 }); }; }
  return o;
}
