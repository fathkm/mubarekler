// ALİ PAŞA TÜRBESİ (Tokat, Ali Paşa Camii avlusu): önünde tuğla ve kesme taş örgülü, geniş kemerli giriş sahanlığı; arkada sekizgen kasnaklı, kurşun kubbeli türbe.
// Dayanak: Commons'taki tek serbest fotoğraf (batı yüz). Kamera 1,2 piksel hatayla çözüldü; ölçek haritadaki izden (sahanlık 6,2 m, türbe 8,3 m). Haritadaki iz sahanlığı güneye kayık gösteriyor, fotoğrafta ise ortada: fotoğrafa uyuldu.
// Yan ve arka yüzler, sağ üst köşe ve içerisi fotoğrafta görünmüyor: yanlar sade, kapı kapalı.
// Yerel eksen: (0,0) sahanlığın önünün ortası, u sağa (güney), d dışarı (batı), h zeminden metre.
import { izTakim } from "./bulut-k-iz.js";
import { rasgele, doku } from "./dokular.js";
import { cubuk } from "./hudayi.js";
import { takim, dikis } from "./tahir-zuhre-orgu.js";
import { ayikla, T_ } from "./fatma-hanim-ortak.js";
import { kar, PI, aralikAc } from "./cimcime-ortak.js";
import { soMalzeme, testere } from "./surici-orgu.js";
import { ot } from "./uc-kumbetler-orgu.js";
import { kufekiM, kufekiT } from "./pasa-ortak.js";
import { yonV } from "./dort-turbe-ortak.js";
import { Mt } from "./bursevi-hayrani-doku.js";
import { cepheM } from "./bulut-k-ortak.js";
import { mezarTakim } from "./bulut-k-mezar.js";
import { almasik, yuzN } from "./bulut-k-almasik.js";
import { molozTakim, kemerP } from "./bulut-k-moloz.js";
import { cevre as cevre30 } from "./bulut-c-cevre.js";

const AZ = 267, O0 = [-5.38, 0.13], W = 3.1, A = 1.86, HI = 2.33, HU = 2.5, HA = 4.33, HT = 5.34, DP = -2.98, WI = 1.425, MW = 4.16, DO = -7.09, DB = DO - MW, HM = 5.4, HK = 6.53;
const R = { tas: T_(["#b9b2a0", "#c6bfad", "#aaa595", "#cfc7b2", "#b0a48e"]), koyu: T_(["#8f8b7d", "#9c9686"]), tug: T_(["#b08d76", "#bd9c84", "#9f7f6b", "#c4a992", "#ab927f"]), harc: T_(["#c9bca8"])[0], derz: T_(["#8d8778"])[0], siva: T_(["#c9cac6"])[0], kur: T_(["#8f9599"])[0], ahs: T_(["#a8642c", "#b8702f", "#98582a"]), dem: T_(["#33302f"])[0], sar: T_(["#e0a92a"])[0], kah: T_(["#7a4a22"])[0], yol: T_(["#8f97a2", "#959da8", "#8a929d", "#99a0aa"]), der: T_(["#e4e6e8"])[0], bor: T_(["#a9a296", "#b7b0a4", "#9b958a"]), siy: T_(["#3b3f47"])[0], ot: T_(["#4f7f30", "#5f9038", "#44722a", "#6c9c40"]) };
const malz = (cep) => soMalzeme("apt", cep, 2901, (Y) => ({ aptTas: kufekiM(doku(Y(kufekiT(2903, 1.6)), { tam: true })), aptAhsap: Mt({ roughness: 0.7 }), aptDemir: Mt({ roughness: 0.6, metalness: 0.2 }), aptLevha: Mt({ roughness: 0.6 }), aptOt: Mt({ roughness: 0.95, side: 2 }) }));
const iciP = (P, x, y) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [a, b] = P[i], [e, f] = P[j]; if (b > y !== f > y && x < ((e - a) * (y - b)) / (f - b) + a) c = !c; } return c; };
const BR = [[0.55, 0.12], [0.62, 2.95], [0.75, 3.45], [1.85, 3.45], [5.7, 1.3], [5.35, -3.2], [5.35, -11.5], [4.4, -11.5], [4.2, 0.12]], BL = [[-0.97, 0.12], [-0.95, 3.45], [-3.0, 2.7], [-6.4, 1.15], [-6.4, -11.5], [-4.4, -11.5], [-4.2, 0.12]];

export function aliPasaTokat(S) {
  const cep = !!S.cep, r = rasgele(2905), g = S.ham(-8, 0) + 0.05, M = cepheM(O0, AZ, g), Q = M.q, ters = M.ters, Wp = (u, d, h) => M(u, h, d), dikMi = () => globalThis.innerWidth < globalThis.innerHeight * 0.8, kis = (t) => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); }, orta = Q(0, -4.2), dg = (a, b, c, d) => [[a, c], [b, c], [b, d], [a, d]], UV = [0, 0, 1, 0, 1, 1, 0, 1];
  const yapi = (u, d, e = 0) => (Math.abs(u) < W + e && d < e && d > DP) || (Math.abs(u) < MW + e && d < DP + e && d > DB - e), cim = (u, d) => iciP(BR, u, d) || iciP(BL, u, d), tasli = (u, d) => u > -11 && u < 12 && d > -12.5 && d < 12;
  const o = {
    C: orta, g, W: (x, y, h) => [x, y, g + h], F: 0, T: (x, y) => [x, y], merkez: orta, yari: 7.5, on: yonV(AZ - 14), tepe: 7.4, alttan: 1, vakit: "ogle", hedefKay: [0, 0], engeller: [], insanOto: 0, icMalzeme: () => malz(cep), yama: { m: orta, y: 34 }, yayDar: [-5, 3],
    yer: (x, y, h) => { const [u, d] = ters(x, y), e = Math.max(-11 - u, u - 12, d - 12, -12.5 - d, 0), q = kis(e / 10); return g - 0.05 + (h - g + 0.05) * q; },
    serbest: (x, y) => { const [u, d] = ters(x, y); if (Math.abs(u) < 0.55 && d < 4 && d > -2.2) return true; if (yapi(u, d, 0.4) || cim(u, d)) return false; return undefined; },
    dolu: [[Q(-W, 0), Q(W, 0), Q(MW, DP), Q(MW, DB), Q(-MW, DB), Q(-MW, DP)]], alan: [["zemin", [Q(-11, 12), Q(12, 12), Q(12, -12.5), Q(-11, -12.5)]]],
    agac: [["cinar", ...Q(12.5, -10), 0.7]], sil: (b) => { const [u, d] = ters(...b.m); return Math.hypot(u, d + 5) < 7; }, yuru: [...Q(7, 13), ...Q(10, 2)]
  };
  o.bakisSec = () => { const k = dikMi(); o.bakis = { u: yonV(AZ - (k ? 10 : 14)), e: 0.06, d: k ? 25 : 18 }; }; o.bakisSec();
  o.ziyaret = () => [
    { yol: [Wp(5, 13, 1.65), Wp(3.2, 9, 1.65)], bak: M(0, 2.8, -1), ad: "Ali Paşa Türbesi", yazi: "Kaynağa göre türbe, 1572’de vefat eden Ali Paşa için camisinin avlusunda, camiden önce yapılmıştır. Kesme taş gövdeyi sekizgen kasnak ve kurşun kaplı kubbe örter." },
    { yol: [Wp(3.2, 9, 1.65), Wp(0, 6.2, 1.65), Wp(0, 2.3, 1.65)], bak: M(0, 2.5, -2.8), ad: "Kemerli giriş", yazi: "Kapının önünde tuğla kemerli bir sahanlık vardır. Kaynağa göre bugüne ulaşan bir kitabesi yoktur. Yan ve arka yüzler fotoğrafta görünmediği için sade çizildi." },
    { yol: [Wp(0, 2.3, 1.65), Wp(0, -0.9, 1.65)], bak: M(0, 1.3, -2.95), ad: "Kabir", yazi: "Kaynağa göre içeride üç sanduka vardır: Ali Paşa, oğlu Mustafa Bey ve büyük olasılıkla eşi Fatma Sultan. İçerinin fotoğrafı bulunmadığından ziyaret kapıda biter. Burada bir Fâtiha okunur." }
  ];
  o.insan = () => [];
  const T = takim(S, "apt", { r, L: R.tug, dz: R.derz }), { Y, pano, yanlar, sec } = T, { bx } = almasik(S, T, { tas: R.tas, tugla: R.tug, harc: R.derz }), Z = mezarTakim(S, "apt", M, T, r), X = molozTakim(S, T, { on: "apt" });
  const tugD = (N, P, delik = [], k = 0, ton = () => 1) => X.duvar(N, { P, delik, tas: R.tug, tugla: R.tug, harc: R.harc, boy: [0.094, 0.096], tug: () => 1, tb: 0.056, td: 0.038, k, ton }), tasD = (N, P, delik = [], k = 0, ren) => X.kesme(N, { P, delik, sira: [0.34, 0.28, 0.4, 0.3, 0.36], harc: R.derz, en: [0.35, 0.95], k, renk: ren || (() => (r() < 0.8 ? sec(R.tas) : sec(R.koyu))) });
  o.yap = () => { const bos = (x, y) => { const [u, d] = ters(x, y); return tasli(u, d); }, agacsiz = (x, y) => { const [u, d] = ters(x, y); return tasli(u, d) || (d > -2 && d < 24 && u > -9 && u < 18); }; aralikAc(S, o, bos); if (S.serpistir) { const e = S.serpistir; S.serpistir = function (b) { const d = e.call(this, b); if (d.ot) d.ot = d.ot.filter(([x, y]) => !bos(x, y)); return d; }; } ayikla(S, o, (x, y) => !agacsiz(x, y)); sahanlik(); kapi(); govde(); ust(); avlu(); cevre30Yap(); };
  function cevre30Yap() { // 30. tur: fotoğraftaki çevre
    const K30 = { ...o, P: Q, ab: ters, g }, kahve = T_(["#4f453c", "#5c5147", "#43392f"]);
    cevre30(S, K30, { agac: [["servi", 4.35, -1.3, 1.35], ["servi", 5.1, -5.6, 1.25], ["karacam", -5.4, 0.5, 1.6], ["karacam", -7, 3.6, 1.55], ["karacam", -8.6, 0.6, 1.65], ["karacam", -5.7, -8, 1.5], ["karacam", -10.5, 4.2, 1.6]], sil: (a, b) => a > -14 && a < 7 && b > -12 && b < 9 });
  }
  const F0 = (s, h, k = 0) => M(s, h, k), KA = kemerP(0, A, -0.1, HU, HA - HU, 30);
  function sahanlik() {
    // Ön yüz: altta kesme taş ayak, başlık taşı, üstte tuğla örgü ve kemer
    for (const s of [-1, 1]) { const [a, b] = s < 0 ? [-W, -A] : [A, W]; tasD(F0, dg(a, b, -0.3, HI)); bx("Tas", F0, a - (s < 0 ? 0.03 : 0.03), b + 0.03, HI, HU, -0.6, 0.035, R.tas[1]); }
    const t = 0.62, KD = kemerP(0, A + t, HU, HU, HA - HU + t, 30); tugD(F0, dg(-W, W, HU, HT - 0.2), [KD], 0, (u, h) => (h < 2.8 ? 0.95 : 1)); X.kemer(F0, { cx: 0, hs: HU, w: A, q: HA - HU, t, a: 0.105, k: 0.004, K: [...R.tug, R.tas[1], R.tas[3], R.tas[0]], harc: R.harc });
    { const n = KD.length; for (let i = 3; i < n; i++) cubuk(S, "aptTugla", F0(...KD[i - 1], 0.012), F0(...KD[i], 0.012), 0.022, kar(R.tug[2], 0.72), 5); } bx("Tugla", F0, -0.13, 0.13, HA + 0.04, HA + t - 0.03, 0.01, 0.03, R.tug[0]);
    X.karin(F0, { cx: 0, hs: HU, w: A, q: HA - HU, d0: 0, d1: -0.55, n: 26, renk: () => kar(R.siva, 0.98), ad: "Siva" }); for (const s of [-1, 1]) { const N = s < 0 ? yuzN(M, [-A, 0], [-A, -0.55]) : yuzN(M, [A, -0.55], [A, 0]); tasD(N, dg(0, 0.55, -0.1, HI)); const E = s < 0 ? yuzN(M, [-A, -0.55], [-WI, -0.55]) : yuzN(M, [WI, -0.55], [A, -0.55]); tasD(E, dg(0, A - WI, -0.1, HI - 0.25)); }
    // Yan yüzler
    for (const s of [-1, 1]) { const N = s < 0 ? yuzN(M, [-W, DP], [-W, 0]) : yuzN(M, [W, 0], [W, DP]); tasD(N, dg(0, -DP, -0.3, HI)); bx("Tas", N, 0, -DP, HI, HU, -0.1, 0.035, R.tas[1]); tugD(N, dg(0, -DP, HU, HT - 0.2)); testere(T, N, 0, -DP, HT - 0.2, { d1: 0.07, K: R.tug }); }
    testere(T, F0, -W, W, HT - 0.2, { d1: 0.07, K: R.tug }); kursunKapak([[-W - 0.13, 0.13], [W + 0.13, 0.13], [W + 0.13, DP], [-W - 0.13, DP]], HT - 0.1, HT);
    // İç yan duvarlar ve sıvalı tonoz: önde geniş, kapı duvarında dar
    for (const s of [-1, 1]) { const a = [s * (WI + 0.0), -0.55], b = [s * WI, DP], N = s < 0 ? yuzN(M, a, b) : yuzN(M, b, a); tasD(N, dg(0, N.l, -0.1, 2.08)); }
    const n = 30, m = 8, K0 = [[-A, 2.08], ...KA.slice(2).reverse(), [A, 2.08]], K1 = [[-WI, 2.08], ...kemerP(0, WI, 0, HI + 0.1, 1.5, 30).slice(2).reverse(), [WI, 2.08]], L = K0.length; void n; for (let j = 0; j < m; j++) for (let i = 0; i + 1 < L; i++) { const p = (k, e) => { const t2 = e / m, q = Math.sin(t2 * PI * 0.5); return M(K0[k][0] + (K1[k][0] - K0[k][0]) * q, K0[k][1] + (K1[k][1] - K0[k][1]) * q, -0.55 + (DP + 0.55) * t2); }; const c = kar(R.siva, 0.94); Y("Siva").dort(p(i, j), p(i + 1, j), p(i + 1, j + 1), p(i, j + 1), [j / 4, i / 8, j / 4, (i + 1) / 8, (j + 1) / 4, (i + 1) / 8, (j + 1) / 4, i / 8], c); }
    for (const s of [-1, 1]) Y("Siva").dort(M(s * A, 2.08, -0.55), M(s * WI, 2.08, -0.55), M(s * WI, 2.08, DP), M(s * WI, 2.08, DP), UV, kar(R.siva, 0.8));
    // Gergi demirleri
    cubuk(S, "aptDemir", M(-A, HU - 0.02, -0.3), M(A, HU - 0.02, -0.3), 0.02, R.dem, 6); for (const s of [-1, 1]) cubuk(S, "aptDemir", M(s * (WI + 0.36), 2.36, -0.6), M(s * (WI - 0.03), 2.3, DP), 0.017, R.dem, 6);
    // Sarı bilgi levhası: yazısı okunmuyor, boş
    bx("Levha", F0, -2.97, -2.53, 1.72, 2.3, 0.004, 0.03, R.kah); bx("Levha", F0, -2.92, -2.58, 1.77, 2.25, 0.03, 0.036, R.sar); { const P = Array.from({ length: 16 }, (_, i) => [-2.75 + 0.1 * Math.cos((i / 8) * PI), 2.18 + 0.032 * Math.sin((i / 8) * PI)]); pano("aptLevha", F0, P, 0.038, R.dem); }
    // Aşınmış taş ve tuğla: kabuk atmış yüzler, boşalmış derzler, saçak altında iki kademe tuğla
    { const iz = izTakim({ pano, r, cep }), bos = (u, h) => Math.hypot(u, (h - HU) * 1.0) < A + 0.68 && h > HU; for (const [y, k] of [[HT - 0.3, 0.03], [HT - 0.245, 0.055]]) for (let u = -W, i = 0; u < W - 0.02; u += 0.2, i++) bx("Tugla", F0, u + 0.004, Math.min(W, u + 0.194), y, y + 0.045, 0, k, kar(R.tug[i % 5], 0.8 + r() * 0.3));
      const yuzey = (N, u0, u1, h0, h1, n, K, ad) => { for (let i = 0; i < (cep ? n / 3 : n); i++) { const w = 0.012 + r() ** 2.5 * 0.13, b = w * (0.35 + r() * 0.5), u = u0 + w + r() * (u1 - u0 - 2 * w), h = h0 + b + r() * (h1 - h0 - 2 * b); iz.leke(ad, N, u, h, w, b, 0.009, kar(sec(K), w > 0.05 ? 0.68 + r() * 0.5 : 0.45 + r() * 0.3)); } };
      for (const s of [-1, 1]) { const a = s < 0 ? -W : A, b = s < 0 ? -A : W; yuzey(F0, a + 0.02, b - 0.02, 0.05, HI, 60, R.tas, "aptTas"); iz.harc("aptTas", F0, [a, b], [0.34, 0.62, 1.02, 1.32, 1.68, 2.02], 10, 0.0095, kar(R.derz, 0.5), { boy: [0.15, 0.5], en: [0.004, 0.012] }); const N = s < 0 ? yuzN(M, [-WI, -0.55], [-WI, DP]) : yuzN(M, [WI, DP], [WI, -0.55]); yuzey(N, 0.05, N.l - 0.05, 0.05, 2.05, 60, R.tas, "aptTas"); }
      for (let i = 0; i < (cep ? 30 : 120); i++) { const u = (r() * 2 - 1) * (W - 0.1), h = HU + 0.1 + r() * (HT - HU - 0.45); if (bos(u, h)) continue; const j = Math.round((h - HU) / 0.095), w = 0.03 + r() * 0.08; pano("aptTas", F0, dg(u - w, u + w, HU + j * 0.095 - 0.03, HU + j * 0.095 + 0.03), 0.007, kar(sec(R.tug), r() < 0.55 ? 0.35 : 1.2)); }
      const N = (s, h, k = 0) => M(s, h, DP + k); for (const [a, b] of [[-WI, -0.55], [0.55, WI]]) yuzey(N, a, b, 0.05, 2.35, 34, R.tas, "aptTas"); }
    // Döşeme
    dose([[-WI - 0.45, -0.02], [WI + 0.45, -0.02], [WI + 0.45, DP], [-WI - 0.45, DP]], 0.012);
  }
  function kapi() {
    const N = (s, h, k = 0) => M(s, h, DP + k), dw = 0.42, KD = kemerP(0, dw, 0.02, 1.68, 0.32, 16), H1 = 2.4, IK = kemerP(0, WI, H1, HI + 0.1, 1.5, 30); tasD(N, dg(-WI - 0.02, WI + 0.02, -0.1, H1), [KD], 0, () => sec(R.tas)); tugD(N, [[-WI, H1], [WI, H1], ...IK.slice(2)], [], 0.0, () => 0.72); bx("Ahsap", N, -WI, WI, 3.42, 3.5, -0.02, 0.012, kar(R.ahs[2], 0.4));
    yanlar("aptTas", N, [...KD, KD[0]], 0, -0.22, kar(R.tas[0], 0.8)); pano("aptAhsap", N, KD, -0.2, kar(R.ahs[2], 0.55)); { const KG = kemerP(0, dw + 0.09, 0.02, 1.68, 0.41, 20), n = KD.length, m = KG.length, H = [KG[1], ...KG.slice(2), KG[0], KD[0], ...KD.slice(2).reverse(), KD[1]]; void n; void m; pano("aptTas", N, H, 0.01, R.tas[1], (s, h) => [s * 0.6, h * 0.6]); yanlar("aptTas", N, [...KD, KD[0]], 0.01, 0, kar(R.tas[0], 0.8)); } const K = kemerP(0, dw - 0.015, 0.03, 1.68, 0.3, 16), yk = (s) => 1.68 + 0.3 * Math.sqrt(Math.max(0, 1 - (s / (dw - 0.015)) ** 2)); void K; const m = 6, w = (2 * dw - 0.03) / m; for (let i = 0; i < m; i++) { const a = -dw + 0.015 + i * w + 0.004, b = a + w - 0.008; pano("aptAhsap", N, [[a, 0.03], [b, 0.03], [b, yk(b)], [(a + b) / 2, yk((a + b) / 2)], [a, yk(a)]], -0.17, kar(R.ahs[i % 3], 0.94 + r() * 0.12), (s, h) => [s, h]); } for (const h of [0.36, 1.5]) { bx("Ahsap", N, -dw + 0.02, dw - 0.02, h, h + 0.06, -0.17, -0.145, R.ahs[2]); for (let i = 0; i < 6; i++) { const s = -0.33 + i * 0.132; Z.sil("Demir", s, DP - 0.14, [[0.002, h + 0.018], [0.013, h + 0.03], [0.002, h + 0.042]], R.dem, 8); } }
    const hal = Array.from({ length: 15 }, (_, i) => { const a = (i / 14) * 2 * PI; return N(0.1 + 0.045 * Math.cos(a), 1.08 + 0.045 * Math.sin(a), -0.15); }); for (let i = 1; i < 15; i++) cubuk(S, "aptDemir", hal[i - 1], hal[i], 0.009, R.dem, 5);
    // Kapının iki yanındaki silme
    for (const [a, b] of [[-WI, -dw], [dw, WI]]) bx("Tas", N, a, b, 0.5, 0.57, 0, 0.05, R.koyu[0]); bx("Tas", N, -dw - 0.05, dw + 0.05, -0.05, 0.03, -0.2, 0.1, R.tas[1]);
  }
  function govde() {
    const F = [[[W, DP], [MW, DP]], [[MW, DP], [MW, DB]], [[MW, DB], [-MW, DB]], [[-MW, DB], [-MW, DP]], [[-MW, DP], [-W, DP]]]; for (const [a, b] of F) { const N = yuzN(M, a, b); tasD(N, dg(0, N.l, -0.3, HM - 0.18)); bx("Tas", N, -0.04, N.l + 0.04, HM - 0.18, HM - 0.09, -0.05, 0.06, R.tas[1]); bx("Tas", N, -0.1, N.l + 0.1, HM - 0.09, HM, -0.05, 0.12, R.tas[0]); }
  }
  function kursunKapak(K, h0, h1) { const n = K.length, m = [K.reduce((a, p) => a + p[0], 0) / n, K.reduce((a, p) => a + p[1], 0) / n]; for (let i = 0; i < n; i++) { const a = K[i], b = K[(i + 1) % n], l = Math.hypot(b[0] - a[0], b[1] - a[1]); Y("Kursun").dort(M(a[0], h0, a[1]), M(b[0], h0, b[1]), M(b[0], h1, b[1]), M(a[0], h1, a[1]), [0, 0, l / 2, 0, l / 2, 0.05, 0, 0.05], kar(R.kur, 0.6)); Y("Kursun").dort(M(a[0], h1, a[1]), M(b[0], h1, b[1]), M(m[0], h1 + 0.12, m[1]), M(m[0], h1 + 0.12, m[1]), [0, 0, l / 2, 0, l / 4, 2, l / 4, 2], R.kur); Y("Tas").dort(M(b[0], h0, b[1]), M(a[0], h0, a[1]), M(m[0], h0, m[1]), M(m[0], h0, m[1]), UV, R.koyu[0]); } }
  function ust() {
    // Köşeleri kesik (sekizgen) kasnak ve basık kurşun kubbe
    const a = 4.0, f = 2.2, O8 = [[-f, a], [f, a], [a, f], [a, -f], [f, -a], [-f, -a], [-a, -f], [-a, f]].map(([u, d]) => [u, DO + d]), e = 0.14; kursunKapak([[-MW - 0.13, DP + 0.13], [MW + 0.13, DP + 0.13], [MW + 0.13, DB - 0.13], [-MW - 0.13, DB - 0.13]], HM - 0.02, HM + 0.06);
    for (let i = 0; i < 8; i++) { const p = O8[i], q = O8[(i + 1) % 8], N = yuzN(M, p, q); X.kesme(N, { P: dg(0, N.l, HM, HK - 0.26), sira: [0.22, 0.2, 0.24], harc: R.derz, en: [0.3, 0.7], renk: () => (r() < 0.75 ? sec(R.tas) : sec(R.tug)) }); testere(T, N, 0, N.l, HK - 0.26, { d1: 0.08, K: R.tug }); bx("Kursun", N, -0.06, N.l + 0.06, HK - 0.15, HK - 0.05, -0.1, e, kar(R.kur, 0.62)); const n = (p2) => [p2[0] * 0.93, DO + (p2[1] - DO) * 0.93], A2 = n(p), B2 = n(q), ex = (v) => [v[0] * (1 + e / a), DO + (v[1] - DO) * (1 + e / a)], P2 = ex(p), Q2 = ex(q); Y("Kursun").dort(M(P2[0], HK - 0.05, P2[1]), M(Q2[0], HK - 0.05, Q2[1]), M(B2[0], HK + 0.1, B2[1]), M(A2[0], HK + 0.1, A2[1]), [0, 0, 1, 0, 1, 0.2, 0, 0.2], R.kur); Y("Kursun").dort(M(A2[0], HK + 0.1, A2[1]), M(B2[0], HK + 0.1, B2[1]), M(0, HK + 0.12, DO), M(0, HK + 0.12, DO), [0, 0, 1, 0, 0.5, 1, 0.5, 1], R.kur); }
    const c = Q(0, DO), Pk = [[3.72, HK + 0.05], [3.7, HK + 0.35], [3.5, HK + 0.75], [3.1, HK + 1.2], [2.5, HK + 1.62], [1.85, HK + 1.95], [1.2, HK + 2.18], [0.6, HK + 2.32], [0.02, HK + 2.37]].map(([q, h]) => [q, g + h]); S.torna("aptKursun", c, Pk, cep ? 32 : 60, R.kur, 6, 0.6); dikis(S, "aptKursun", c, Pk, 28, kar(R.kur, 0.88), { q: 0.026 }); for (const i of [2, 4, 6]) S.torna("aptKursun", c, [[Pk[i][0] + 0.012, Pk[i][1] - 0.012], [Pk[i][0] + 0.012, Pk[i][1] + 0.012]], 48, kar(R.kur, 0.84));
    Z.sil("Kursun", 0, DO, [[0.12, HK + 2.34], [0.13, HK + 2.42], [0.05, HK + 2.5], [0.09, HK + 2.6], [0.04, HK + 2.7], [0.06, HK + 2.78], [0.01, HK + 2.95]], kar(R.kur, 0.8), 12);
  }
  // Plak taş döşeme: dizi d boyunca, açık derzli; çim yatakların dışında kalan parçalar
  function dose(P, h) { const us = P.map((p) => p[0]), ds = P.map((p) => p[1]), u0 = Math.min(...us), u1 = Math.max(...us), d0 = Math.min(...ds), d1 = Math.max(...ds); Y("Beton").dort(M(u0, h - 0.006, d1), M(u1, h - 0.006, d1), M(u1, h - 0.006, d0), M(u0, h - 0.006, d0), [0, 0, (u1 - u0) / 4, 0, (u1 - u0) / 4, (d1 - d0) / 4, 0, (d1 - d0) / 4], R.der); const en = 0.5; for (let i = 0; u0 + i * en < u1 - 0.02; i++) { const a = u0 + i * en, b = Math.min(u1, a + en); let d = d0 - r() * 0.7; while (d < d1) { const l = 0.75 + r() * 0.1, p = Math.max(d, d0), q = Math.min(d1, d + l); if (q - p > 0.03) Y("Beton").dort(M(a + 0.013, h, q - 0.008), M(b - 0.013, h, q - 0.008), M(b - 0.013, h, p + 0.008), M(a + 0.013, h, p + 0.008), [a / 3, p / 3, b / 3, p / 3, b / 3, q / 3, a / 3, q / 3], kar(sec(R.yol), 0.94 + r() * 0.12)); d += l; } } }
  function avlu() {
    dose([[-11, 12], [12, 12], [12, 0.0], [-11, 0.0]], 0.0); dose([[-11, 0], [-MW, 0], [-MW, -12.5], [-11, -12.5]], 0.0); dose([[MW, 0], [12, 0], [12, -12.5], [MW, -12.5]], 0.0); Y("Beton").dort(M(-MW, 0.001, DP + 3), M(MW, 0.001, DP + 3), M(MW, 0.001, -12.5), M(-MW, 0.001, -12.5), UV, R.yol[0]); // yapı altı ve arkası
    for (const B of [BR, BL]) { const n = B.length; T.pano("aptOt", (u, d2, k = 0) => M(u, 0.11 + k, d2), B, 0, T_(["#5a8038"])[0], (u, h) => [u / 2, h / 2]); for (let i = 0; i < n; i++) { const a = B[i], b = B[(i + 1) % n], N0 = yuzN(M, a, b), l = N0.l, ters2 = B === BL ? 1 : -1; void ters2; const m = Math.max(1, Math.round(l / 0.75)); for (let j = 0; j < m; j++) { const s0 = (l * j) / m + 0.006, s1 = (l * (j + 1)) / m - 0.006, c = kar(sec(R.bor), 0.92 + r() * 0.14); bx("Beton", N0, s0, s1, 0, 0.15, -0.07, 0.07, c); bx("Beton", (s, h, k = 0) => N0(l - s, h, -k), l - s1, l - s0, 0, 0.15, -0.07, 0.07, c); } }
      const us = B.map((p) => p[0]), ds = B.map((p) => p[1]); for (let i = 0; i < (cep ? 500 : 2600); i++) { const u = Math.min(...us) + r() * (Math.max(...us) - Math.min(...us)), d = Math.min(...ds) + r() * (Math.max(...ds) - Math.min(...ds)); if (iciP(B, u, d) && !yapi(u, d, 0.05)) ot(Y("Ot"), M(u, 0.1, d), 0.05 + r() * 0.05, r, R.ot, 5); } }
    // Koyu taş şerit
    { const L = [[7.6, 12], [7.5, 5.8], [5.95, 0.6], [5.75, -3.2], [5.75, -12.5]], w = 0.2; for (let i = 1; i < L.length; i++) { const [a, b] = [L[i - 1], L[i]], l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = [((b[1] - a[1]) / l) * w, (-(b[0] - a[0]) / l) * w]; Y("Beton").dort(M(a[0] - n[0], 0.012, a[1] - n[1]), M(b[0] - n[0], 0.012, b[1] - n[1]), M(b[0] + n[0], 0.012, b[1] + n[1]), M(a[0] + n[0], 0.012, a[1] + n[1]), [0, 0, l / 3, 0, l / 3, 0.1, 0, 0.1], R.siy); } }
  }
  return o;
}
