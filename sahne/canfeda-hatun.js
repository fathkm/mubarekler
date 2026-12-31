// CANFEDÂ TEKKESİ HAZİRESİ (Kabataş): alçak taş duvar ve siyah demir parmaklık içinde, yoncalı toprakta iki silindir mezar taşı.
// Dayanak: Maurice Flesier'in Commons'taki fotoğrafı (CC BY-SA 4.0). Kamera, bir metre kabul edilen parmaklık boyundan çözüldü; öteki ölçüler buna göredir.
// Tahminler: hazirenin haritadaki yönü (arkadaki yapının cephesine paralel), fotoğrafın dışında kalan sağ uç, kapının solu, arkadaki beyaz yapının boyu ve öteki yüzleri. Taşların yazısı güvenle okunamadığı için bantların içi sade kıvrım dal bırakıldı.
// Yerel eksen: a dışarıdan bakana göre sağa, b sokağa, h kaldırımdan yukarı (metre).
import { doku, rasgele, tuval } from "./dokular.js";
import { eskit } from "./bursa-ortak.js";
import { isle } from "./foto.js";
import { Mt, T_ } from "./bursevi-hayrani-doku.js";
import { renk } from "./yapi.js";
import { cubuk } from "./hudayi.js";
import { ag, ot } from "./uc-kumbetler-orgu.js";
import { kar, PI, aralikAc } from "./cimcime-ortak.js";
import { orgu, eskime } from "./surici-orgu.js";
import { eksen, sahneO, bosalt, takimla } from "./sahabe-ortak.js";
import { D4 } from "./vezir-ortak.js";
import { bcMalzeme, iz, yolBosalt, yaprakKume, mermerT } from "./bulut-c-ortak.js";
import { sokakK, agacKoy } from "./cevre-k.js";

const AZ = 144.4, TOP = 1.0, KAP = 1.05, A0 = -2, A1 = 4.2, B1 = 1; // yön, toprak, duvar kapağının üstü, parmaklığın sol ve sağ ucu, ön çizgisi
const BINA = [[-19.1, 12], [-7.5, -1.8], [-0.1, 3.5], [-7.5, 18.6]];
const R = { mavi: renk("#dcdde2"), bej: renk("#e2dfd9"), tas: T_(["#b8ac9c", "#c2b7a8", "#aca092", "#b9aa94"]), tugla: T_(["#d6d2cb", "#cbc6be", "#dfdbd4", "#c4bdb1"]), harc: renk("#8d877b"), kapak: renk("#8c8b88"), demir: renk("#1a1b20"), beyaz: renk("#eceef2"), derz: renk("#b4b8c0"), basamak: renk("#a69f95"), plaka: renk("#c9c7bf"), toprak: renk("#4c5f2a"), yos: T_(["#6d8a3a", "#5b7a30"]), yonca: T_(["#5f8f35", "#74a344", "#4f7c2b", "#86b355", "#6a9a3c"]) };
const TASLAR = [ // [a, b, yarıçap, boy, tepe biçimi, eğim, renk, bantlar (tepeden, boyun oranı)]
  [-1.63, 0.74, 0.073, 0.76, [[1, 0.93], [0.93, 0.965], [0.76, 0.99], [0.6, 1]], [0.022, 0.0], R.mavi, [0.07, 0.165, 0.265, 0.36, 0.455, 0.55]],
  [-0.74, 0.76, 0.092, 0.66, [[1, 0.8], [0.97, 0.87], [0.86, 0.94], [0.62, 0.985], [0.3, 1]], [0.004, 0.01], R.bej, [0.1, 0.25, 0.4, 0.55, 0.7, 0.85, 0.985]]
];
/* Kabartma bantlar: iki yanı çizgili satırlar, içinde sade kıvrım dal. [renk, kabartma] */
const bantT = (L, tohum) => { const w = 1024, h = 1024, c = mermerT(tohum, { koyu: 0.12, egim: 1.1, adet: 40, zemin: "#efeeec" }), x = c.getContext("2d"), [k, y] = tuval(w, h), r = rasgele(tohum); y.fillStyle = "#777"; y.fillRect(0, 0, w, h); for (let i = 0; i < 5000; i++) { x.fillStyle = r() < 0.6 ? "rgba(70,72,78,.12)" : "rgba(255,255,255,.2)"; x.fillRect(r() * w, r() * h, 1 + r() * 3, 1 + r() * 2); }
  const ciz = (yol, en) => { for (const [X, dx, dy, s, q] of [[x, 3, 4, "rgba(66,66,72,.62)", 3], [x, -2, -3, "rgba(255,255,255,.75)", 0], [x, 0, 0, "#d6d5d3", -2], [y, 0, 0, "#c8c8c8", 2], [y, 0, 0, "#fff", -4]]) { X.save(); X.translate(dx, dy); X.strokeStyle = s; X.lineWidth = Math.max(2, en + q); X.lineCap = "round"; X.beginPath(); yol(X); X.stroke(); X.restore(); } };
  for (const t of L) for (const d of [-7, 7]) ciz((X) => { X.moveTo(-20, t * h + d); X.lineTo(w + 20, t * h + d); }, 7);
  for (let j = 1; j < L.length; j++) { const a = L[j - 1] * h + 16, b = L[j] * h - 16, m = (a + b) / 2, H = b - a, n = 9, f = (u) => m + Math.sin(u * n * PI * 2 + j) * H * 0.2; ciz((X) => { for (let i = 0; i <= 120; i++) X.lineTo((i / 120) * w, f(i / 120)); }, 8); for (let i = 0; i < n * 8; i++) { const u = (i + 0.5) / (n * 8), d = i % 2 ? 1 : -1, X0 = u * w, Y0 = f(u); for (const [X, a, b, z, k2] of [[x, 2, 3, "rgba(66,66,72,.6)", 1.1], [x, -1, -2, "rgba(255,255,255,.7)", 1.05], [x, 0, 0, "#d6d5d3", 0.95], [y, 0, 0, "#f4f4f4", 1]]) { X.fillStyle = z; X.beginPath(); X.ellipse(X0 + 5 + a, Y0 + d * H * 0.17 + b, H * 0.13 * k2, H * 0.055 * k2, d * 0.85, 0, 7); X.fill(); } } }
  eskit(c, x, tohum + 1, 0.12); return [c, k]; };
const beyazT = () => { const [c, x] = tuval(512), r = rasgele(1788); x.fillStyle = "#fbfbfb"; x.fillRect(0, 0, 512, 512); eskit(c, x, 1789, 0.06); void r; return c; };
const malz = (cep) => bcMalzeme("cf", cep, 1785, { tasZemin: "#efece4", ek: (Y) => { const tas = TASLAR.map((q, i) => { const [c, k] = bantT(q[7], 1785 + i * 7); return Mt({ map: doku(Y(c), { tam: true }), roughness: 0.85, ...(cep ? {} : { bumpMap: doku(Y(k), { renk: false }), bumpScale: 5 }) }); }); return { cfYazi0: tas[0], cfYazi1: tas[1], cfBeyaz: Mt({ map: doku(beyazT(), { tam: true }), roughness: 0.7 }), cfToprak: isle(Mt({ roughness: 1 }), "puruzlu", { uv: [2, 2], guc: 0.6, kabart: 1.2, doy: 0.05 }) }; } });

export function canfedaHatun(S) {
  const X = eksen(S, [0, 0], AZ, [6, 5], 0.05), { P, ab, g, hat, Q, W: V } = X, cep = !!S.cep, SAG = [[2, -3.5], [A1, -2.1]];
  const o = sahneO(S, X, {
    yari: 5, tepe: 2.6, vakit: "ogle", icMalzeme: () => malz(cep), icKat: g, merkez: P(-1.1, 0.8), bakisAyar: { u: -0.36, e: 0.07, d: 3.5, dik: { s: -0.4, e: 0.12, d: 5.2 } }, yayDar: [-3, 6], yama: { m: P(0, 1), y: 14 },
    serbest: (x, y) => { const [a, b] = ab(x, y); if (a > -5 && a < A1 + 0.3 && b < 1.4 && b > -3) return false; return a > -5 && a < 6 && b >= 1.4 && b < 5 ? true : undefined; }, dolu: [Q(-3.4, A1 + 0.2, -3, 1.3), BINA], sil: (b) => { const m = b.m || [99, 99]; return Math.hypot(m[0] + 8.5, m[1] - 8) < 3.5; },
    alan: [["andezitZ", Q(-6, 6, 1.1, 4.2)]], agac: [["cam", ...P(5.6, -6.5), 0.8], ["cinar", ...P(5.4, -1.2), 0.7]], yuru: [...P(1.4, 4.6), ...P(-1, 2.2)]
  });
  o.ziyaret = () => [
    { yol: [V(0.6, 4.4, 1.65), V(-0.4, 3.3, 1.6)], bak: V(-1.1, 0.6, 1.35), ad: "Canfedâ Tekkesi haziresi", yazi: "Kabataş’ta 18. yüzyılın sonlarında kurulan Nakşibendî Canfedâ Tekkesi’nden kalan küçük mezarlıktır. Canfedâ Hatun’un burada yattığına dair kaynak bulunamadı. Arkadaki yapı ile parmaklığın fotoğrafta görünmeyen uçları yaklaşık çizildi." },
    { yol: [V(-1.3, 2.4, 1.6), V(-1.55, 1.75, 1.55)], bak: V(-1.63, 0.74, 1.42), ad: "Soldaki taş", yazi: "Silindir biçimli taşın yalnız üst yarısı yazılıdır; satırlar kabartma çizgilerle ayrılır. Hazirede 1785 ve 1787 tarihli taşlar olduğu bilinir, fakat bu taşın hangisi olduğu belli değildir. Yazı güvenle okunamadığı için yerine sade kıvrım dal kondu." },
    { yol: [V(-0.95, 1.85, 1.55), V(-0.72, 1.7, 1.55)], bak: V(-0.74, 0.76, 1.35), ad: "Sağdaki taş", yazi: "Tepesi yuvarlak, daha kalın ve kısa bir taştır; kabartma satırlar dibine kadar iner. Pargalı İbrahim Paşa’nın burada yattığı söylentisi yaygındır, ama tekke paşadan çok sonra kurulmuştur. Burada yatanların hepsi için bir Fâtiha okunur." }
  ];
  o.insan = () => []; takimla(S, "cf", o, R.tas, R.harc, 1785); const { r, T_: T } = o, { Y, sec, pano, kutu } = T, ton = (c, k = 0.05) => kar(c, 1 - k + r() * 2 * k);
  function taslar() {
    TASLAR.forEach(([A, B, q, H, tepe, [ea, eb], c], k) => { const n = cep ? 20 : 44, L = [[1.03, -0.12], [1.02, 0.2], [1, 0.5], ...tepe, [0.001, 1.002]], at = (f, s, h) => V(A + Math.sin(f) * q * s + ea * h, B + Math.cos(f) * q * s + eb * h, TOP + h * H); ag(S.b("cfYazi" + k), (i, j) => { const f = PI + (i / n) * 2 * PI, [s, h] = L[j]; return at(f, s * (1 + 0.012 * Math.sin(3 * f + h * 3)), h); }, n, L.length - 1, (i, j) => kar(c, 0.72 + 0.28 * Math.min(1, Math.max(0, L[j][1] * 3 + 0.3))), (i, j) => [i / n, L[j][1]]); });
  }
  const parmaklik = (p, q, h0 = KAP + 0.03, H = 1) => { const M = hat(p, q), c = R.demir, m = Math.round(M.l / 0.185); for (const h of [h0, h0 + H - 0.03]) kutu("cfBoya", M, M.l / 2, h, M.l, 0.03, -0.02, 0.02, c); for (let i = 1; i < m; i++) kutu("cfBoya", M, (i * M.l) / m, h0 + 0.02, 0.032, H - 0.04, -0.008, 0.024, c); for (const u of [0, M.l]) kutu("cfBoya", M, u, h0 - 0.02, 0.065, H + 0.03, -0.032, 0.033, c); for (let u = 0.1; u < M.l; u += 1.35) { kutu("cfBoya", M, u + 0.55, KAP, 0.1, 0.012, -0.03, 0.06, c); cubuk(S, "cfBoya", M(u + 0.57, KAP + 0.01, 0.04), M(u + 0.57, KAP + 0.05, 0.04), 0.009, renk("#55565a"), 6); } };
  function duvar(p, q, { y0 = -0.1, ic = 0.05, dis = 0.2 } = {}) { // bloklu alçak duvar, iki kat kapak
    const M = hat(p, q), es = eskime(r, { H: 0.84, ak: 0.3, nem: 0.35, leke: 0.12, nemH: 0.4, akH: 0.5 }), Mf = (u, h, d = 0) => M(u, h, dis + d), a = -dis + 0.002, b = M.l + dis - 0.002;
    orgu(Y("Tas"), Y("Harc"), Mf, { u0: a, u1: b, h0: y0, h1: 0.84, boy: [0.13, 0.145], en: [0.32, 0.46], g: 0.005, kose: 0.008, oyn: 0.003, pah: 0.006, kal: [-0.002, 0.006], dip: -0.008, K: R.tas, harc: R.harc, ara: 0.12, ton: es, r }); iz(T, "cfNem", Mf, D4(a, b, y0, 0.7), -0.1, 0.8, 0.012, { en: 3 });
    kutu("cfDuz", M, M.l / 2, 0.84, M.l + 2 * dis + 0.05, 0.075, -ic, dis + 0.03, ton(kar(R.kapak, 1.12))); let u = -dis - 0.09; const son = M.l + dis + 0.09; while (u < son - 0.01) { let w = 0.95; if (son - u - w < 0.4) w = son - u; kutu("cfDuz", M, u + w / 2, 0.93, w - 0.008, KAP - 0.93, -ic - 0.02, dis + 0.09, ton(R.kapak, 0.08)); u += w; } kutu("cfHarc", M, M.l / 2, 0.912, M.l + 2 * dis, 0.02, -ic, dis - 0.02, kar(R.kapak, 0.5));
    for (let i = 0; i < M.l * 16; i++) { const v = r() * M.l; ot(S.b("cfOt"), Mf(v, r() < 0.6 ? 0.91 : 0.835, 0.0), 0.012 + r() * 0.02, r, R.yos, 3); }
  }
  const ayak = (a, b) => { const M4 = X.yuzler(a - 0.16, a + 0.16, b - 0.16, b + 0.16); for (const M of M4) orgu(Y("Tas"), Y("Harc"), M, { u0: 0, u1: M.l, h0: -0.1, h1: 2.02, boy: [0.092, 0.098], en: [0.3, 0.34], g: 0.004, kose: 0.004, oyn: 0.002, pah: 0.007, kal: [-0.002, 0.008], dip: -0.012, K: R.tugla, harc: kar(R.harc, 1.1), ara: 0.1, r }); const M = M4[0]; kutu("cfDuz", M, 0.16, 2.02, 0.44, 0.07, -0.38, 0.06, R.kapak); };
  function hazire() {
    duvar([A0, B1], [A1, B1]); duvar([A0, 0.3], [A0, B1]); duvar([A1, B1], [A1, SAG[1][1]]); parmaklik([A0, B1], [A1, B1]); parmaklik([A0, 0.34], [A0, B1]); parmaklik([A1, B1], SAG[1]); parmaklik(SAG[1], SAG[0]); duvar(SAG[1], SAG[0], { y0: 0.4 });
    ayak(-2.1, 0.16); ayak(-3.42, 0.16);
    { // demir kapı: altta sac levha, üstte ve altta dikme; ardında taş basamaklar
      const M = hat([-3.26, 0.2], [-2.26, 0.2]), c = R.demir; for (const u of [0.03, 0.97]) kutu("cfBoya", M, u, 0.04, 0.06, 1.96, -0.03, 0.03, c); for (const h of [0.04, 0.72, 1.94]) kutu("cfBoya", M, 0.5, h, 0.94, 0.05, -0.02, 0.02, c); kutu("cfBoya", M, 0.5, 0.74, 0.94, 0.3, -0.012, 0.012, c); for (let i = 1; i < 5; i++) kutu("cfBoya", M, i * 0.2, 0.08, 0.03, 1.88, -0.014, 0.014, c); kutu("cfBoya", M, 0.88, 1.02, 0.05, 0.12, 0.012, 0.05, renk("#6b6d70"));
      for (let i = 0; i < 6; i++) { const N = hat([-3.26, 0.05 - i * 0.3], [-2.26, 0.05 - i * 0.3]); kutu("cfDuz", N, 0.5, i * 0.167 - 0.1, 1.0, 0.267, i === 5 ? -1.4 : -0.33, 0.02, ton(R.basamak, 0.08)); } for (const [p, q] of [[[-2.24, -2.85], [-2.24, 0.02]], [[-3.28, 0.02], [-3.28, -2.85]]]) { const N = hat(q, p); pano("cfTas", N, D4(0, N.l, -0.1, 1.06), 0, R.tas[1]); pano("cfTas", hat(p, q), D4(0, N.l, -0.1, 1.06), 0, R.tas[1]); } }
    // toprak ve taş plakalı geçit
    { const L = [[-2.2, -2.88], [1.98, -2.88], [2, -3.45], [A1 - 0.05, -2.05], [A1 - 0.05, 0.95], [A0, 0.95], [A0, 0], [-2.2, 0]]; Y("Toprak").duz(L.map((q) => P(...q)), null, g + TOP - 0.01, R.toprak, 2); for (let i = 0; i < 6; i++) { const b0 = 0.85 - i * 0.62, M = hat([0.02 + i * 0.04, b0], [0.5 + i * 0.04, b0]); if (b0 > -2.7) kutu("cfDuz", M, 0.24, TOP - 0.03, 0.48, 0.07, -0.61, 0, ton(R.plaka)); } }
    const bos = (a, b) => (a > -0.08 && a < 0.72) || TASLAR.some((q) => Math.hypot(a - q[0], b - q[1]) < q[2] + 0.02), Yo = Y("Ot"), N = cep ? 3500 : 11000;
    for (let i = 0; i < N; i++) { const a = -2.15 + r() * 6.2, b = 0.92 - r() ** 1.3 * 3.6; if (bos(a, b) || (a > 2 && b < -2)) continue; const h = 0.05 + 0.1 * r() + (b < 0.5 ? 0.05 : 0), z = TOP + h, s = 0.009 + r() * 0.01, c = ton(sec(R.yonca), 0.16), f = r() * 6; for (let k = 0; k < 3; k++) { const e = f + k * 2.09, C = Math.cos(e), D = Math.sin(e); Yo.dort(V(a, b, z), V(a + (C + D * 0.55) * s, b + (D - C * 0.55) * s, z + 0.005), V(a + C * 1.7 * s, b + D * 1.7 * s, z), V(a + (C - D * 0.55) * s, b + (D + C * 0.55) * s, z + 0.005), [0, 0, 1, 0, 1, 1, 0, 1], kar(c, 0.85 + r() * 0.3)); } }
    for (let i = 0; i < 170; i++) { const a = -2.1 + r() * 6.1, b = 0.8 - r() * 3.4; if (bos(a, b) || (a > 2 && b < -2)) continue; yaprakKume(S, "cfOt", V, [a, b, TOP + 0.06], 0.17, 0.11, cep ? 30 : 60, R.yonca, 0.03, r, { sark: 0.5, en: 0.6 }); }
  }
  // Sağdaki komşu bahçenin ağaçları ve yola dökülmüş yapraklar
  function yakin() { const A2 = sokakK(S, 451); agacKoy(S, [["cam", P(6.4, -4.6), 0.6, "ladin"], ["cinar", P(8.6, -3.0), 0.95, "ihlamur"], ["cinar", P(9.8, -6.8), 1.1, "ihlamur"]]); A2.yaprak(P, 220, (q) => [-3 + q() * 8, 1.5 + q() * 2.4], ["#a8823c", "#8d6a33", "#6f5228"], { boy: 0.06 }); }
  function yapi() { // arkadaki beyaz kaplamalı yapı: yatay derzler; öteki yüzleri sade
    const H = 9.5, L = BINA.map((q) => ab(...q)); L.forEach((p, i) => { const M = hat(p, L[(i + 1) % 4]), D = i === 1; pano("cfBeyaz", M, D4(0, M.l, -0.5, H), 0, R.beyaz); for (let h = 1.95; h < H; h += D ? 0.42 : 1.4) kutu("cfBoya", M, M.l / 2, h, M.l, 0.018, -0.01, 0.004, R.derz); for (const u of [0.35, M.l - 0.35]) kutu("cfBeyaz", M, u, -0.5, 0.7, H + 0.5, -0.02, 0.07, kar(R.beyaz, 0.96)); kutu("cfBeyaz", M, M.l / 2, H, M.l + 0.3, 0.3, -0.4, 0.15, kar(R.beyaz, 0.92)); }); Y("Beton").duz(BINA, null, g + H + 0.02, R.kapak);
  }
  o.yap = () => { const bos = (x, y) => { const [a, b] = ab(x, y); return a > -6 && a < 6.5 && b > -4.5 && b < 5; }; aralikAc(S, o, bos); bosalt(S, o, [[-6, 5.2, -4.5, 5]]); yolBosalt(S, (x, y) => { const [a, b] = ab(x, y); return a > -3.8 && a < 4.6 && b > -3.6 && b < 1.4; }); taslar(); hazire(); yapi(); yakin(); };
  return o;
}
