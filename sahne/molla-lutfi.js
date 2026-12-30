// ŞEHİT MOLLA LUTFÎ KABRİ (İstanbul Eyüpsultan, Defterdar): üstü açık, taş-tuğla almaşık duvarlı küçük hazire çevirmesi.
// Dayanak: Commons'taki dokuz fotoğraf (Karakalem, 19.09.2026; CC BY-SA 4.0). Üç dış kareden kamera ve ölçüler birlikte çözüldü: 11,0 x 6,0 m, duvar 2,3 m.
// Yön: saat 11.00'de pencereden içeri düşen ışığın doğrultusundan ve yol adasının biçiminden; kapı yüzü doğu-kuzeydoğuya bakar. Adanın içindeki yeri 2 m kadar oynayabilir.
// Yerel düzlem: u cephe boyunca dışarıdan bakana göre sağa (kuzey-kuzeybatı), y içeri; F(u, h, d) dışa d.
import { yum } from "./bursa-ortak.js";
import { cubuk } from "./hudayi.js";
import { tasDuvar, duzM } from "./uc-kumbetler-orgu.js";
import { takim } from "./tahir-zuhre-orgu.js";
import { rasgele } from "./dokular.js";
import { lokma, yesil, ot, ayikla, kar, renk } from "./istanbul-dort-ortak.js";
import { mlMalzeme } from "./molla-lutfi-doku.js";

const AZ = (68 * Math.PI) / 180, C = [-4.9, -2.2], LX = 11, LY = 6, H = 2.3, KA = 0.72, PI = Math.PI;
const ADA = [[4.9, -32.3], [-9.1, -4.3], [-12.2, 2.1], [-11.1, 8.6], [-9.5, 10.1], [-6.9, 10.1], [-1.8, 3.5], [12.7, -29]];
const TAS = ["#d8d4c9", "#cfcabe", "#dfdcd3", "#c9c3b5", "#d4cfc3", "#cdc3ab"].map(renk), TUG = ["#b58d7d", "#a98070", "#c09b8b", "#a67d6c"].map(renk), HAR = renk("#a79083"), KAP = ["#7f7468", "#776c61", "#887d70", "#7b7065"].map(renk), YE = renk("#1f4b42"), TOP = renk("#8b7862");
// Sıra kotları: 1 taş, 0 tuğla
const SIRA = [[-0.25, 0.1, 2], [0.1, 0.28, 0], [0.28, 0.55, 1], [0.55, 0.75, 0], [0.75, 1.01, 1], [1.01, 1.22, 0], [1.22, 1.49, 1], [1.49, 1.72, 0], [1.72, 1.985, 1], [1.985, H, 1]];
const KP = [5.02, 6.04, 0.1, 2.26], PA = [2.43, 3.37, 0.57, 1.985], PB = [7.67, 8.59, 0.57, 1.985], PS = [2.53, 3.46, 0.55, 1.985], PO = [4.4, 6.66];

const icinde = ([x, y], L) => L.reduce((t, [a, b], i) => { const [c, d] = L[(i + 1) % L.length]; return b > y !== d > y && x < ((c - a) * (y - b)) / (d - b) + a ? !t : t; }, false);
export function mollaLutfi(S) {
  const g = S.ham(...C) + 0.06, r = rasgele(900), n = [Math.sin(AZ), Math.cos(AZ)], t = [-n[1], n[0]], O = [C[0] - t[0] * (LX / 2) + n[0] * (LY / 2), C[1] - t[1] * (LX / 2) + n[1] * (LY / 2)], F = duzM(O, AZ, 0, g), P = (u, y) => F(u, 0, -y).slice(0, 2), W = (u, y, h) => F(u, h, -y);
  const uy = (x, y) => { const X = x - O[0], Y = y - O[1]; return [X * t[0] + Y * t[1], -(X * n[0] + Y * n[1])]; }, dk = (a, b, c, d) => [P(a, c), P(b, c), P(b, d), P(a, d)];
  const o = {
    merkez: C, yari: 7, on: n, T: P, tepe: 3.3, vakit: "ogle", insanOto: 0, dolu: [dk(0, LX, 0, LY)], engeller: [], alan: [["cim", ADA]], yama: { m: C, y: 20 }, icMalzeme: mlMalzeme,
    agac: [["servi", ...P(3.7, 7.3), 1.35], ["servi", ...P(5.9, 7.5), 1.45], ["servi", ...P(8.0, 7.4), 1.35], ["servi", ...P(6.6, 4.55), 0.5], ["cinar", ...P(-3.2, 5.4), 1.15], ["cinar", ...P(-6.5, 1.8), 1.1], ["cinar", ...P(-11.5, 3), 1.15], ["cinar", ...P(12.4, 6.4), 0.8]],
    yayDar: [-14, 10], bakis: { u: (() => { const a = P(1.8, -9), l = Math.hypot(a[0] - C[0], a[1] - C[1]); return [(a[0] - C[0]) / l, (a[1] - C[1]) / l]; })(), e: 0.16, d: 12 }, yuru: [...P(2, -6), ...P(5.4, -1.6)],
    sil: (b) => { const [u, y] = uy(...b.m); return u > -3 && u < 14 && y > -4 && y < 9; },
    yer(x, y, h) { const [u, w] = uy(x, y), e = Math.hypot(Math.max(0, -1.5 - u, u - LX - 1.5), Math.max(0, -2.5 - w, w - LY - 1.5)), k = yum(0, 5, e); return (g - 0.05) * (1 - k) + h * k; }
  };
  let kat = g, cep = false, T, Y, sec, pano, yanlar, kutu; Object.defineProperty(o, "icKat", { get: () => kat });
  o.bakisSec = () => { o.bakis.d = globalThis.innerWidth < globalThis.innerHeight * 0.8 ? 24 : 12; }; // dar telefon ekranında yapının tamamı sığsın
  o.serbest = (x, y) => { const [u, w] = uy(x, y); if (u < -5 || u > LX + 4 || w < -8 || w > LY + 1.6) return undefined; kat = g; return !(u > -0.4 && u < LX + 0.4 && w > -0.4 && w < LY + 0.4); };
  o.ziyaret = () => [
    { yol: [W(1.4, -8.2, 2.1), W(3.2, -5.4, 1.8)], bak: W(5.4, 0, 1.6), ad: "Şehit Molla Lutfî", yazi: "Fatih Sultan Mehmed'in kütüphanecisi, matematik ve kelâm âlimi Molla Lutfî'nin kabri, taş ve tuğla sıralarıyla örülmüş küçük bir çevirmenin içindedir. Çevirmenin üstü açıktır; duvarların tepesini eğimli taş kapaklar örter." },
    { yol: [W(4.6, -4.4, 1.75), W(5.2, -2.9, 1.7)], bak: W(5.53, 0, 1.75), ad: "Kapı ve kitabe", yazi: "Kitabede “Merhum ve mağfur Şehid Molla Lütfi” yazar; vefat tarihi Aralık 1494, H. 900 olarak verilir. Kaynaklarda idam günü 23 Ocak 1495'tir. Duvarları 1994'te Eyüp Belediyesi onarttı. Demir kapı fotoğraflarda kilitlidir, bu yüzden içeri girilmez." },
    { yol: [W(8.1, -1.6, 1.65), W(8.2, -0.46, 1.55)], bak: W(7.5, 3.6, 0.35), ad: "Pencereden kabirler", yazi: "İçeride taş çerçeveli birkaç mezar ve silindir biçimli taşlar vardır. Hangisinin Molla Lutfî'ye ait olduğu fotoğraflardan anlaşılamadı. Fâtiha pencerenin önünde okunabilir." },
    { yol: [W(11.6, -2.6, 1.75), W(13.8, 0.4, 1.8)], bak: W(10.6, 2.4, 1.3), ad: "Taş ve tuğla örgü", yazi: "Duvarda bir sıra beyaz küfeki taşı ile üç sıra ince tuğla dönüşümlü gider. Taşların üstündeki kara benekler likendir." },
    { yol: [W(13.6, -3.5, 4.2), W(12.4, -1.5, 5.4)], bak: W(5.4, 3.3, 0.2), ad: "Çevirmenin içi", yazi: "Yukarıdan bakınca mezarların çevirmeyi enine kestiği görülür. Molla Lutfî'yi halk ve birçok âlim şehit saymıştır." }
  ];
  o.insan = () => [[...P(7.05, -1.25), g, P(5.5, 0), "dua", cep ? "amca" : "ceketli"]];
  // Dört dış ve dört iç yüz
  const DIS = [[(u, h, d = 0) => W(u, -d, h), LX, [KP, PA, PB]], [(u, h, d = 0) => W(LX + d, u, h), LY, [PS]], [(u, h, d = 0) => W(LX - u, LY + d, h), LX, []], [(u, h, d = 0) => W(-d, LY - u, h), LY, [[LY - PS[1], LY - PS[0], PS[2], PS[3]]]]];
  o.yap = () => { cep = !!S.cep; T = takim(S, "id", { r, L: TUG, dz: HAR }); ({ Y, sec, pano, yanlar, kutu } = T); ayikla(S, o, (x, y) => { const [u, w] = uy(x, y); return u > -13 && u < 15 && w > -7 && w < 9; }); duvarlar(); kapaklar(); kapi(); pencereler(); ic(); zemin(); }; return o;

  /* ---- Almaşık duvar ---- */
  function almas(M, l, dl, { h1 = H, bas = 0, sir = SIRA, ton = 1 } = {}) {
    const dD = dl.map(([a, b, c, d]) => ({ u0: a, u1: b, alt: c, ust: () => d }));
    // tuğla sıralarında açıklıkların iki yanı kesme taştır
    const kose = (h) => dl.filter(([, , c, d]) => h > c - 0.02 && h < d).flatMap(([a, b, c, d]) => [[a - 0.2 - r() * 0.12, a, c, d], [b, b + 0.2 + r() * 0.12, c, d]]), kDelik = (K) => [...dD, ...K.map(([a, b]) => ({ u0: a, u1: b, alt: -9, ust: () => 99 }))], KS = {}, ks = (a, b) => (KS[a] ||= (() => { const K = kose((a + b) / 2); for (const [p, q] of K) { const h1b = Math.min(b, h1), h = (a + h1b) / 2; pano("idDuz", M, [[p - 0.012, a], [q + 0.012, a], [q + 0.012, h1b], [p - 0.012, h1b]], 0.0, kar(HAR, isl(h) * ton)); kutu("mlTas", M, (p + q) / 2, a + 0.012, q - p, h1b - a - 0.024, 0, 0.006 + r() * 0.008, kar(sec(TAS), (0.94 + r() * 0.09) * isl(h) * ton)); } return kDelik(K); })());
    const isl = (h) => 1 - 0.16 * Math.exp(-Math.max(0, h - 0.05) / 0.22) - 0.08 * yum(2.0, 2.3, h);
    for (const [a, b, tip] of sir) { if (a >= h1) continue; if (tip) tasDuvar(S.b("mlTas"), M, [a, Math.min(b, h1)], () => [bas, l], { r, en: tip === 2 ? [0.6, 1.2] : cep ? [0.5, 0.95] : [0.24, 0.85], g: tip === 2 ? 0.004 : 0.012, gu: 0.011, dd: 0.02, delik: dD, derz: HAR, kal: () => (tip === 2 ? 0.035 : (r() - 0.5) * 0.014), renk: (j, z, u, h) => kar(tip === 2 ? renk("#a59c8c") : sec(TAS, z), (0.94 + z() * 0.09) * isl(h) * ton) });
      else if (cep) tasDuvar(Y("Tug"), M, [a, a + (b - a) / 3, a + ((b - a) * 2) / 3, b], () => [bas, l], { r, en: [1.2, 2.2], g: 0.011, dd: 0.016, delik: ks(a, b), derz: HAR, renk: (j, z, u, h) => kar(sec(TUG, z), isl(h) * ton) }); else tasDuvar(Y("Tug"), M, [a, a + (b - a) / 3, a + ((b - a) * 2) / 3, b], () => [bas, l], { r, en: [0.26, 0.5], g: 0.011, gu: 0.006, dd: 0.018, delik: ks(a, b), derz: HAR, kal: () => (r() - 0.5) * 0.012, renk: (j, z, u, h) => kar(sec(TUG, z), (0.93 + z() * 0.13) * isl(h) * ton) }); }
    // pencere yanlarındaki söve taşları ve derinlik
    for (const [a, b, c, d] of dl) yanlar("mlTas", M, [[a, c], [a, d], [b, d], [b, c], [a, c]], 0, -KA, kar(TAS[3], 0.92 * ton));
  }
  function duvarlar() {
    for (const [M, l, dl] of DIS) almas(M, l, dl);
    const a = KA, ter = (L, l) => L.map(([p, q, c, d]) => [l - q, l - p, c, d]), IC = [[(u, h, d = 0) => W(LX - a - u, a + d, h), LX - 2 * a, ter([KP, PA, PB].map(([p, q, c, d]) => [p - a, q - a, c, d]), LX - 2 * a)], [(u, h, d = 0) => W(LX - a - d, LY - a - u, h), LY - 2 * a, [[LY - a - PS[1], LY - a - PS[0], PS[2], PS[3]]]], [(u, h, d = 0) => W(a + u, LY - a - d, h), LX - 2 * a, []], [(u, h, d = 0) => W(a + d, a + u, h), LY - 2 * a, [[PS[0] - a, PS[1] - a, PS[2], PS[3]]]]]; for (const [M, l, dl] of IC) almas(M, l, dl.map((q) => q), { ton: 0.95 });
  }
  /* ---- Duvar üstünün eğimli taş kapakları: dış saçak, mahya, iç saçak ---- */
  function kapaklar() {
    const e = 0.09, HS = 0.43, halka = (q) => [[q, q], [LX - q, q], [LX - q, LY - q], [q, LY - q]], D = halka(-e), R = halka(KA / 2), I = halka(KA + e * 0.6), Yk = Y("Duz");
    const at = (P0, P1, f) => [P0[0] + (P1[0] - P0[0]) * f, P0[1] + (P1[1] - P0[1]) * f];
    // Ön yüzde kapaklar yükseltilmiş kapı bölümüne dayanıp kesilir: kenarın dolu parçaları (iki uç çizgide ayrı oranlar)
    const parca = (i, A, B) => { const p = A[i], q = A[(i + 1) % 4], s = B[i], w = B[(i + 1) % 4]; if (i) return [[p, q, s, w]]; const f = (a, b, u) => at(a, b, (u - a[0]) / (b[0] - a[0])); return [[p, f(p, q, PO[0]), s, f(s, w, PO[0])], [f(p, q, PO[1]), q, f(s, w, PO[1]), w]]; };
    const serit = (A, B, h0, h1) => { for (let i = 0; i < 4; i++) for (const [p, q, s, w] of parca(i, A, B)) { const l = Math.hypot(q[0] - p[0], q[1] - p[1]), m = Math.max(1, Math.round(l / 0.62)), Z = [0]; for (let k = 1; k < m; k++) Z.push((k + (r() - 0.5) * 0.35) / m); Z.push(1); for (let k = 0; k < m; k++) { const a = Z[k] + 0.004 / l, b = Z[k + 1] - 0.004 / l, c = kar(sec(KAP), 0.92 + r() * 0.16), dz = (r() - 0.5) * 0.016, V = [[...at(p, q, a), h0 + dz], [...at(p, q, b), h0 + dz], [...at(s, w, b), h1 + dz], [...at(s, w, a), h1 + dz]].map(([u, y, h]) => W(u, y, h)), o2 = r(); Yk.dort(...V, [o2, 0, o2 + 0.16, 0, o2 + 0.16, 0.14, o2, 0.14], c); const kk = [V[1], V[2]], alt = kk.map((v) => [v[0], v[1], v[2] - 0.03]); Yk.dort(kk[0], kk[1], alt[1], alt[0], [0, 0, 0.1, 0, 0.1, 0.01, 0, 0.01], kar(c, 0.5)); } } };
    serit(D, R, H + 0.06, H + HS); serit(I, R, H + 0.06, H + HS); for (const [A, m] of [[D, 1], [I, -1]]) { const k = halka(m > 0 ? 0.01 : KA - 0.01), c = kar(KAP[1], 0.82); for (let i = 0; i < 4; i++) for (const [p, q, s, w] of parca(i, A, k)) { Yk.dort(W(...p, H - 0.005), W(...q, H - 0.005), W(...q, H + 0.065), W(...p, H + 0.065), [0, 0, 2, 0, 2, 0.02, 0, 0.02], c); Yk.dort(W(...s, H + 0.004), W(...w, H + 0.004), W(...q, H - 0.005), W(...p, H - 0.005), [0, 0, 2, 0, 2, 0.02, 0, 0.02], kar(c, 0.6)); } }
    // kapak derzlerinin altı boş görünmesin
    for (const A of [D, I]) for (let i = 0; i < 4; i++) for (const [p, q, s, w] of parca(i, A, R)) Yk.dort(W(...p, H + 0.035), W(...q, H + 0.035), W(...w, H + HS - 0.025), W(...s, H + HS - 0.025), [0, 0, 2, 0, 2, 0.1, 0, 0.1], renk("#584e45"));
    for (let i = 0; i < (cep ? 10 : 40); i++) { const u = r() * LX, y = r() < 0.5 ? 0.1 : LY - 0.2; ot(S, P(u, y), g + H + 0.2, r, 0.05, 3); }
  }
  /* ---- Yükseltilmiş kapı bölümü ---- */
  function kapi() {
    const [a, b] = PO, h1 = 2.86, e = 0.035, M = (u, h, d = 0) => W(u, -e - d, h), Mi = (u, h, d = 0) => W(a + b - u, KA + 0.03 + d, h), sir = [[H - 0.02, 2.4, 0], [2.4, 2.62, 0], [2.62, h1, 1]];
    for (const m of [M, Mi]) almas(m, b, [], { h1, bas: a, sir }); for (const [u, s] of [[a, -1], [b, 1]]) almas((y, h, d = 0) => W(u + s * d, s < 0 ? KA + 0.03 - y : y - e, h), KA + 0.03 + e, [], { h1, sir });
    // beşik kapak, iki yanda üçgen alınlık
    const x0 = a - 0.1, x1 = b + 0.1, y0 = -e - 0.12, y1 = KA + 0.13, ym = KA / 2, ht = h1 + 0.5, K = 4; for (const y of [y0, y1]) for (let i = 0; i < K; i++) { const p = x0 + ((x1 - x0) * i) / K + 0.004, q = x0 + ((x1 - x0) * (i + 1)) / K - 0.004, c = kar(sec(KAP), 0.95 + r() * 0.12); Y("Duz").dort(W(p, y, h1 + 0.05), W(q, y, h1 + 0.05), W(q, ym, ht), W(p, ym, ht), [i * 0.2, 0, i * 0.2 + 0.15, 0, i * 0.2 + 0.15, 0.16, i * 0.2, 0.16], c); Y("Duz").dort(W(p, y, h1 - 0.02), W(q, y, h1 - 0.02), W(q, y, h1 + 0.052), W(p, y, h1 + 0.052), [0, 0, 0.2, 0, 0.2, 0.02, 0, 0.02], kar(c, 0.85)); } Y("Duz").dort(W(x0, y0, h1 - 0.015), W(x1, y0, h1 - 0.015), W(x1, y1, h1 - 0.015), W(x0, y1, h1 - 0.015), [0, 0, 0.6, 0, 0.6, 0.3, 0, 0.3], kar(KAP[1], 0.6)); for (const [u, s] of [[a, 1], [b, -1]]) { Y("Duz").dort(W(u, 0, h1 - 0.02), W(u, KA, h1 - 0.02), W(u, ym, ht - 0.07), W(u, ym, ht - 0.07), [0, 0, 0.2, 0, 0.1, 0.12, 0.1, 0.12], renk("#b39c88")); for (const y of [y0, y1]) Y("Duz").dort(W(u - s * 0.1, y, h1 - 0.02), W(u - s * 0.1, y, h1 + 0.05), W(u - s * 0.1, ym, ht), W(u - s * 0.1, ym, ht - 0.08), [0, 0, 0.02, 0, 0.02, 0.2, 0, 0.2], kar(KAP[2], 0.85)); }
    // kitabe
    { const p = 4.9, q = 6.16, k0 = 2.29, k1 = 2.81; kutu("idPirinc", M, (p + q) / 2, k0, q - p, k1 - k0, 0, 0.03, renk("#8f8471")); S.b("mlKitabe").dort(M(p, k0, 0.032), M(q, k0, 0.032), M(q, k1, 0.032), M(p, k1, 0.032), [0, 0, 1, 0, 1, 1, 0, 1], [1, 1, 1]); }
    // demir kapı: kalın çerçeve, lokmalı ızgara, eşik
    const [p, q, h0, h2] = KP, D = (u, h, d = 0) => W(u, 0.12 - d, h); for (const x of [p + 0.03, q - 0.03]) kutu("idDemir", D, x, h0, 0.06, h2 - h0, -0.03, 0.03, YE); for (const h of [h0, h2 - 0.06]) kutu("idDemir", D, (p + q) / 2, h, q - p, 0.06, -0.03, 0.03, YE); for (const x of [p + 0.09, q - 0.09]) kutu("idDemir", D, x, h0 + 0.06, 0.035, h2 - h0 - 0.12, -0.02, 0.035, kar(YE, 1.12)); lokma(S, D, p + 0.09, q - 0.09, h0 + 0.05, h2 - 0.05, 0, { nx: 4, ny: 10, q: 0.013, c: YE }); kutu("mlTas", (u, h, d = 0) => W(u, -d, h), (p + q) / 2, -0.12, q - p + 0.5, 0.215, -KA, 0.05, renk("#8d8579")); { const c = D(p + 0.1, 1.42, 0.05); S.torna("idPirinc", c.slice(0, 2), [[0.0, c[2] - 0.03], [0.03, c[2] - 0.03], [0.03, c[2] + 0.02], [0, c[2] + 0.02]], 10, renk("#b99b4e")); }
  }
  function pencereler() { const [F0, F1, , F3] = DIS.map((q) => q[0]); for (const [M, [a, b, c, d]] of [[F0, PA], [F0, PB], [F1, PS], [F3, DIS[3][2][0]]]) { const m = (u, h, z = 0) => M(u, h, z - 0.14); for (const x of [a + 0.02, b - 0.02]) kutu("idDemir", m, x, c, 0.04, d - c, -0.02, 0.02, YE); for (const h of [c, d - 0.04]) kutu("idDemir", m, (a + b) / 2, h, b - a, 0.04, -0.02, 0.02, YE); lokma(S, m, a + 0.02, b - 0.02, c, d, 0, { nx: 5, ny: 7, q: 0.012, c: YE }); kutu("mlTas", M, (a + b) / 2, c - 0.27, b - a + 0.3, 0.268, -0.4, 0.008, kar(renk("#8f8a7f"), 1.0)); } }
  /* ---- İç: toprak, taş çerçeveli mezarlar, silindir taşlar ---- */
  function ic() {
    const z = 0.07, a = KA, N = cep ? 10 : 24, m = cep ? 6 : 13; const nk = (i, j) => { const u = a + ((LX - 2 * a) * i) / N, y = a + ((LY - 2 * a) * j) / m; return W(u, y, z + 0.03 * Math.sin(u * 2.3) * Math.sin(y * 3.1)); }; for (let i = 0; i < N; i++) for (let j = 0; j < m; j++) Y("Toprak").dort(nk(i, j + 1), nk(i, j), nk(i + 1, j), nk(i + 1, j + 1), [i * 0.12, j * 0.12 + 0.12, i * 0.12, j * 0.12, i * 0.12 + 0.12, j * 0.12, i * 0.12 + 0.12, j * 0.12 + 0.12], kar(TOP, 0.82 + r() * 0.2));
    const G = ["#837f79", "#7b7772", "#8b8780"].map(renk), kt = (u, y, w, l, h0, h1, k = 1) => S.kutu("idDuz", P(u, y), t, g + z + h0, w, l, h1 - h0, kar(sec(G), k * (0.94 + r() * 0.1)), 0.8);
    const cer = (u, y0, y1, w, h, taban) => { const y = (y0 + y1) / 2; for (const s of [-1, 1]) { kt(u + s * (w / 2 - 0.13), y - 0.28, 0.25, y1 - y0 - 0.58, -0.05, h); } kt(u, y0 + 0.16, w, 0.3, -0.05, h); kt(u, y1 - 0.32, w, 0.62, -0.05, h); if (taban) S.kutu("idDuz", P(u, y), t, g + z, w - 0.4, y1 - y0 - 0.8, 0.05, kar(TOP, 0.75)); };
    // güneydeki kapak taşı, ortadaki iki çerçeve, kuzeydeki parçalı çerçeve
    kt(2.75, 2.9, 0.55, 2.15, -0.05, 0.14); kt(2.15, 2.7, 0.42, 2.35, -0.05, 0.09, 0.95); kt(3.2, 2.9, 0.22, 2.1, -0.05, 0.1); kt(2.65, 1.4, 0.95, 0.75, -0.05, 0.12, 1.05); cer(4.75, 1.35, 4.2, 1.1, 0.2, 1); cer(6.75, 1.25, 4.35, 1.3, 0.34, 1); kt(8.35, 2.6, 0.32, 2.3, -0.05, 0.17); kt(9.05, 2.6, 0.3, 2.3, -0.05, 0.13); kt(8.7, 4.15, 1.05, 0.8, -0.05, 0.16, 1.05);
    const sil = (u, y, q, h) => S.torna("idDuz", P(u, y), [[q, g + z - 0.1], [q * 0.97, g + z + h - 0.06], [q * 0.85, g + z + h], [0, g + z + h + 0.02]], cep ? 14 : 22, renk("#8f8a80")); sil(1.35, 1.65, 0.2, 1.0); sil(1.3, 3.6, 0.17, 1.02);
    // yatık duran mezar taşı parçası ve taş gülle
    { const M = (u, h, d = 0) => W(1.75 + d + h * 0.22, 4.35 - u, h + z), p = [[-0.3, 0], [0.3, 0], [0.3, 0.78], [0.12, 0.98], [-0.12, 0.98], [-0.3, 0.78]]; for (const d of [0, -0.12]) pano("idDuz", M, p, d, G[2]); yanlar("idDuz", M, [...p, p[0]], 0, -0.12, G[1]); const q = [[-0.22, 0.1], [0.22, 0.1], [0.22, 0.72], [-0.22, 0.72], [-0.22, 0.1]]; for (let i = 1; i < 5; i++) cubuk(S, "idDuz", M(...q[i - 1], 0.005), M(...q[i], 0.005), 0.012, kar(G[2], 1.1), 4); S.torna("idDuz", P(1.4, 4.75), Array.from({ length: 9 }, (_, i) => { const e = -PI / 2 + (i / 8) * PI; return [0.17 * Math.cos(e), g + z + 0.85 + 0.17 * Math.sin(e)]; }), 16, G[1]); S.torna("idDuz", P(1.4, 4.75), [[0.13, g + z - 0.1], [0.12, g + z + 0.7]], 14, G[0]); }
    for (const [u, y, R] of [[6.75, 3.0, 0.3], [4.8, 2.4, 0.28], [3.9, 1.2, 0.22], [7.8, 1.3, 0.2]]) yesil(S, P(u, y), g + z + 0.02, R, 0.35, 120, r); yaprak(a, LX - a, a, LY - a, z + 0.04, cep ? 60 : 260);
  }
  function yaprak(u0, u1, y0, y1, z, N) { const L = ["#9a6a35", "#8a5a30", "#b08545", "#7a5a3a"].map(renk); for (let i = 0; i < N; i++) { const u = u0 + r() * (u1 - u0), y = y0 + r() * (y1 - y0), s = 0.03 + r() * 0.035, a = r() * 6.3, c = Math.cos(a) * s, d = Math.sin(a) * s; Y("Yaprak").dort(W(u - c, y - d, z), W(u + d, y - c, z + r() * 0.02), W(u + c, y + d, z), W(u - d, y + c, z + r() * 0.02), [0, 0, 1, 0, 1, 1, 0, 1], kar(sec(L), 0.8 + r() * 0.4)); } }
  /* ---- Çevre: parke yol, sarı-beyaz bordür, çim, dökülmüş yapraklar ---- */
  function zemin() {
    const PK = ["#8d8a86", "#83807c", "#97938e", "#7c7976"].map(renk), a = cep ? 0.42 : 0.21, b = cep ? 0.24 : 0.12, parke = (u0, u1, y0, y1) => { pano("idDuz", (u, h, d = 0) => W(u, h, d), [[u0, y0], [u1, y0], [u1, y1], [u0, y1]], 0.008, renk("#5d5b54")); for (let j = 0; y0 + j * b < y1 - 0.02; j++) for (let i = -1; u0 + i * a < u1; i++) { const p = Math.max(u0, u0 + (i + (j % 2) * 0.5) * a), q = Math.min(u1, u0 + (i + 1 + (j % 2) * 0.5) * a), y = y0 + j * b; if (q - p < 0.03) continue; const h = 0.018 + r() * 0.008; Y("Duz").dort(W(p + 0.005, y + b - 0.005, h), W(p + 0.005, y + 0.005, h), W(q - 0.005, y + 0.005, h), W(q - 0.005, y + b - 0.005, h), [p / 4, y / 4 + 0.03, p / 4, y / 4, q / 4, y / 4, q / 4, y / 4 + 0.03], kar(sec(PK), 0.9 + r() * 0.16)); } };
    parke(-3.4, LX + 1.35, -1.3, -0.02); parke(LX + 0.05, LX + 1.35, -0.02, 3.8); kutu("idDuz", (u, h, d = 0) => W(LX + 1.4, u, h), 1.4, -0.1, 4.8, 0.16, -0.05, 0.05, renk("#9a968e")); parke(-1.4, -0.05, 2.3, 3.5);
    // rögar kapağı çerçevesi
    S.torna("idDuz", P(3.9, -0.75), [[0.3, g + 0.02], [0.3, g + 0.07], [0.2, g + 0.07], [0.2, g + 0.02]], 22, renk("#96918a"));
    // ada bordürü
    for (let i = 0; i < ADA.length; i++) { const p = ADA[i], q = ADA[(i + 1) % ADA.length], l = Math.hypot(q[0] - p[0], q[1] - p[1]), e = [(q[0] - p[0]) / l, (q[1] - p[1]) / l], m = Math.max(1, Math.round(l / 0.95)); for (let k = 0; k < m; k++) { const f = ((k + 0.5) * l) / m, c = [p[0] + e[0] * f, p[1] + e[1] * f]; if (Math.hypot(c[0] - C[0], c[1] - C[1]) > 17) continue; const z = S.h(...c); S.kutu("idDuz", c, e, z - 0.1, l / m - 0.012, 0.17, 0.24, kar(renk(k % 2 ? "#c79a2c" : "#d5d2c8"), 0.85 + r() * 0.15), 0.8); } }
    const N = cep ? 160 : 700; for (let i = 0; i < N; i++) { const u = -4 + r() * 18, y = -3.4 + r() * 11.5; if (u > -0.1 && u < LX + 1.3 && y > -1.3 && y < LY + 0.1) continue; const p = P(u, y); if (!icinde(p, ADA)) continue; ot(S, p, Math.max(S.h(...p), g - 0.05) + 0.01, r, 0.05 + r() * 0.07, 4); } for (let i = 0; i < (cep ? 14 : 46); i++) { const k = r() * 34, q = k < 11 ? [k, -0.06] : k < 17 ? [LX + 0.07, k - 11] : k < 28 ? [k - 17, LY + 0.08] : [-0.08, k - 28]; if (q[0] > 4.8 && q[0] < 6.3 && q[1] < 0) continue; ot(S, P(...q), g + 0.01, r, 0.1 + r() * 0.12, 6); }
    yesil(S, P(-0.45, 4.1), g, 0.45, 0.8, 260, r, ["#3f5a30", "#4c6a38", "#35502c"], 0.09); yesil(S, P(LX + 0.6, 5.2), g, 0.6, 0.6, 240, r); yaprak(-3.5, 0, -1, 7, 0.03, cep ? 40 : 160); yaprak(0, LX, -2.4, -0.1, 0.035, cep ? 20 : 60);
  }
}
