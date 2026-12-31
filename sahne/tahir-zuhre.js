// TAHİR İLE ZÜHRE MESCİDİ ve türbesi, Konya (Beyhekim mahallesi): kubbeli tuğla mescit, doğusunda çini kaplı kapılı giriş bölümü ve türbe odası.
// Dayanak: OpenStreetMap sınırı (yaklaşık 10,7 x 8,3 m) ve Commons'taki otuz sekiz fotoğraf. Yükseklik ve açıklıklar on fotoğrafın ortak kamera çözümünden çıkarıldı.
// P(a, b): a doğu cephesinden doğuya, b güneydoğu köşesinden kuzeye. h: avlu döşemesinden metre; güney ve batıdaki sokak avludan yüksektir.
import { derinle } from "./bulut-b34-ortak.js";
import * as THREE from "three";
import { renk, B, ccw } from "./yapi.js";
import { rasgele } from "./dokular.js";
import { cubuk } from "./hudayi.js";
import { yum, kemerN } from "./bursa-ortak.js";
import { takim, dikis, kf, kemerYol, sirala, kar, PI2 } from "./tahir-zuhre-orgu.js";
import { tzMalzeme, O, R } from "./tahir-zuhre-doku.js";
import { tzIc, tzCanli } from "./tahir-zuhre-ic.js";
import { tzCevre } from "./tahir-zuhre-cevre.js";
import { cevre30, YES } from "./cevre30.js";
import { renkAyar } from "./renk31.js";

export function tahirZuhre(S) {
  const kay = S.t?.kay || [0, 0], C0 = [3.1 - kay[0], -0.5 - kay[1]], e = [0.972, 0.236], n = [-0.236, 0.972], r = rasgele(1270), cep = !!S.cep;
  const P = (a, b) => [C0[0] + e[0] * a + n[0] * b, C0[1] + e[1] * a + n[1] * b], ab = (x, y) => { const X = x - C0[0], Y = y - C0[1]; return [X * e[0] + Y * e[1], X * n[0] + Y * n[1]]; };
  const G = S.ham(...P(0, -1.5)) - O.SOK, W = (a, b, h) => [...P(a, b), G + h], WI = (a, b, h) => W(a, b, O.KAT + h), dk = (a0, a1, b0, b1) => ccw([P(a0, b0), P(a1, b0), P(a1, b1), P(a0, b1)]);
  const AV = { a1: 6.3, b1: 15.4, a0: -11 }; // avlunun sınırları
  const avlu = (a, b) => (a > -0.4 && a < AV.a1 && b > 0.1 && b < AV.b1 + 3) || (a > AV.a0 && a <= 0 && b > 7.2 && b < AV.b1), yapi = (a, b, d = 0) => a > -O.L - d && a < d && b > -d && b < (a > O.KS - d ? O.B : O.MB) + d;
  const yer = (x, y, h) => { const [a, b] = ab(x, y); if (Math.abs(a) > 40 || Math.abs(b) > 40) return h; if (avlu(a, b)) return G; if (yapi(a, b, -0.25)) return G - 0.35; const s = O.SOKB + (O.SOK - O.SOKB) * yum(-O.L, 0, a), d = Math.max(-b, -O.L - a, a - AV.a1, 0); return G + s + (h - G - s) * yum(3, 14, d); };
  let kat = G; const serbest = (x, y) => {
    const [a, b] = ab(x, y); kat = S.h(x, y); if (a < -13 || a > 7.5 || b < -2 || b > 17) return; const I = (q, d) => a > q.a0 + d && a < q.a1 - d && b > q.b0 + d && b < q.b1 - d;
    if (I(O.mes, 0.35)) { kat = G + O.KAT; return !(a < -8.7 && b < 3.4); } if (I(O.met, 0.3) || (a >= -1.1 && a < 0.3 && Math.abs(b - O.KP) < 0.35) || (a > -4.3 && a < -2.7 && Math.abs(b - O.KB) < 0.4)) { kat = G + O.KAT; return true; } if (yapi(a, b, 0.35)) return false;
    if (a > 2.9 && a < 4.1 && b > -1.2 && b < 1) { kat = G + (b < -0.1 ? 0.75 : b < 0.3 ? 0.5 : b < 0.65 ? 0.25 : 0); return true; } if (Math.abs(b) < 0.5 && a > 0 && a < 6.6) return false; if (a > 6 && a < 6.7) return false; if (a < -10.4 && b > 7) return false; if (b > AV.b1 - 0.4) return false; if (b > 0.5 || (b > 7 && a > -11)) return true;
  };
  const o = {
    P, ab, G, W, WI, dk, AV, r, serbest, yer, get icKat() { return kat; }, T: P, merkez: P(-4.2, 3.6), yari: 8, on: e, C: P(-4.2, 3.6), tepe: 9.2, yama: { m: P(-2.4, 5.6), y: 17 }, vakit: "sabah", icMerkez: P(-5, 4.2), duz: [16, 30],
    dolu: [dk(-O.L, 0, 0, O.MB), dk(O.KS, 0, O.MB, O.B)], engeller: [], sil: (b) => /tahir/i.test(b.ad || "") || Math.hypot(b.m[0], b.m[1]) < 6,
    alan: [["mermerZ", dk(0, AV.a1, 0, AV.b1 + 3)], ["kaldirimZ", dk(-O.L, 0, O.MB, 11.2)], ["cim", dk(AV.a0, -0.6, 11.2, AV.b1)], ["kaldirimZ", dk(-O.L - 1.7, AV.a1, -1.7, 0)], ["kaldirimZ", dk(-O.L - 1.7, -O.L, -1.7, AV.b1)]],
    agac: [["cam", ...P(4.9, 12.6), 0.78], ["cam", ...P(-7.6, 13.2), 0.92], ["cam", ...P(-3.2, 13.6), 0.7], ["cinar", ...P(4.8, 8.8), 0.28]],
    bakis: { u: [P(0.6, -0.8)[0] - C0[0], P(0.6, -0.8)[1] - C0[1]], e: 0.2, d: 13.5 }, yuru: [...P(3.4, 6.2), ...P(0, 6.2)], icMalzeme: () => tzMalzeme(S.cep), icCanli: (Q, sahne) => tzCanli(o, S, Q, sahne)
  };
  o.ziyaret = () => [
    { yol: [W(9.5, -9, 4), W(6.2, -6.8, 2.9)], bak: W(-3.4, 3, 2.9), ad: "Tahir ile Zühre Mescidi", yazi: "Selçuklu döneminden kalan küçük bir tuğla mescit ve türbe. Kitabesi yoktur. Araştırmacılar 13. yüzyılın ikinci yarısına tarihler ve Sahip Ata ile ilişkilendirir." },
    { yol: [W(3.6, -1.6, 2.5), W(3.4, 1.2, 1.7), W(3.0, 2.2, 1.65)], bak: W(0, 2.0, 2.3), ad: "Türbe penceresi", yazi: "Güneydoğu köşedeki odanın penceresidir. Kemerin iki yanında firuze, beyaz ve siyah çiniden geçmeli bir bezeme görülür. Üstündeki levhada 1991 onarımı yazılıdır." },
    { yol: [W(3.5, 5, 1.65), W(2.1, 6.2, 1.55)], bak: W(0, 6.2, 1.62), ad: "Çinili kapı", yazi: "Kapıyı iki sıra çini kuşak çevirir. Firuze ve siyah parçalar, kiremit rengi geçmelerin arasına yerleştirilmiştir. Altta yer yer dökülmüş çiniler onarılmadan bırakılmıştır." },
    { yol: [W(0.9, 6.2, 1.55), WI(-0.9, 6.2, 1.5), WI(-1.75, 6.7, 1.45)], bak: WI(-1.93, 4.9, 3.35), ad: "Giriş bölümü", yazi: "Üstünü balıksırtı örülmüş tuğla bir tonoz örter. Tonozun ortasında firuze ve mor parçalardan bir baklava vardır." },
    { yol: [WI(-1.9, 5.4, 1.5)], bak: WI(-1.9, 3.5, 1.45), ad: "Türbe odası", yazi: "Yıldızlı çini çerçevenin ortasındaki demirli pencere türbeye bakar. İçerideki iki sanduka sonradan konmuştur. Burada kimin yattığı kesin olarak bilinmiyor. Sessizce Fâtiha okunabilir." },
    { yol: [WI(-2.6, 5.6, 1.5), WI(-4.6, 5.5, 1.55), WI(-6.2, 5.3, 1.6)], bak: WI(-7.0, 2.4, 5.0), ad: "Kubbe", yazi: "Kubbenin tuğlaları halka halka, zikzak bir desenle dizilmiştir. Geçişte büyük tuğla üçgenler kullanılmıştır. Göbekteki çini yuvarlakta Allah adı ile dört halifenin adlarının yazılı olduğu belirtilir." },
    { yol: [WI(-6.6, 4.9, 1.6)], bak: WI(-6.75, 0.8, 1.62), ad: "Mihrap", yazi: "Kademeli, üçgen başlıklı mihrabın çevresini çini şeritler dolaşır. Alt bölümü onarım ürünüdür. Yeşil levhada Hz. Zekeriyyâ'nın mihraba girişini anlatan âyetten bir bölüm yazılıdır (Âl-i İmrân 37)." },
    { yol: [WI(-4.6, 5.5, 1.55), WI(-1.6, 6.2, 1.5), W(1.2, 6.2, 1.6), W(4.2, 10.4, 1.8), W(2.2, 12.4, 2.2)], bak: W(-3.6, 7.6, 3), ad: "Halk hikâyesi", yazi: "Yapı adını, birbirine kavuşamayan Tahir ile Zühre'nin halk hikâyesinden alır. Hikâye dilden dile anlatılır. Türbede gerçekten onların yattığını gösteren bir belge yoktur." }
  ];
  o.insan = () => [[...WI(-3.4, 4.3, 0), P(-2.2, 3.3), "dua", cep ? "ceketli" : "amca", 1], [...W(3.6, 9.2, 0), P(0, 6.2), "bagli", "hanim"], [...WI(-5.6, 3.2, 0), P(-6.6, 0), "bagli", "genc", 1]];

  /* ---------- Yüzler: u dışarıdan bakana göre sağa ---------- */
  const T = derinle(takim(S, "tz", { r, L: R.tug, dz: R.dz, orguTon: 1.25 }), { L: R.tug, dz: R.dz }), { Y, tugla, kemer, moloz, kesme, pano, kutuUv, yanlar, kutu, gozlu, izgara } = T;
  const ME = (u, h, d = 0) => W(d, u, h), MS = (u, h, d = 0) => W(u, -d, h), MW = (u, h, d = 0) => W(-O.L - d, -u, h), MN = (u, h, d = 0) => W(-u, O.MB + d, h), MK = (u, h, d = 0) => W(-u, O.B + d, h), MD = (u, h, d = 0) => W(O.KS - d, -u, h);
  const DK = (u0, u1, alt, ust) => ({ u0, u1, alt, ust: () => ust }), KM = (x, w, alt, H, y) => ({ u0: x - w / 2, u1: x + w / 2, alt, ust: kf(w / 2, H, y, x) });
  // Saçak altında akıntı, dipte nem koyuluğu
  const is = (k) => (u, h) => 1 - 0.3 * Math.max(0, Math.sin(u * 1.7 + k) * 0.6 + Math.sin(u * 4.3 + k * 2) * 0.5) * yum(4.4, 5.9, h) - 0.16 * Math.exp(-Math.max(0, h) / 0.5);
  const hatil = (M, u0, u1, d = 0.01) => { const m = Math.max(1, Math.round((u1 - u0) / 2.4)); for (let i = 0; i < m; i++) { const p = u0 + ((u1 - u0) * i) / m, q = u0 + ((u1 - u0) * (i + 1)) / m; kutu("tzAhsap", M, (p + q) / 2, O.HAT, q - p - 0.012, 0.1, -0.1, d + r() * 0.012, kar(R.hatil, 0.85 + r() * 0.35)); } };
  Object.assign(o, { TK: T, ME, MS, MW, MN, MK, hatil });
  o.yap = () => {
    if (S.ekAgac) S.ekAgac = S.ekAgac.filter(([, x, y]) => { const [a, b] = ab(x, y); return !(a > -14 && a < 8 && b > -4 && b < 18); }); if (S.serpistir) { const eski = S.serpistir, el = new Set(o.agac.map((q) => q[1] + "_" + q[2])), uz = ([x, y]) => { const [a, b] = ab(x, y); return !(a > -14 && a < 9 && b > -9 && b < 18); }; S.serpistir = function (b) { const d = eski.call(this, b); for (const k of ["cinar", "servi", "cam"]) if (d.agac?.[k]) d.agac[k] = d.agac[k].filter((q) => el.has(q[0] + "_" + q[1]) || uz(q)); if (d.lamba) d.lamba = d.lamba.filter(uz); if (d.yeni) d.yeni = d.yeni.filter(uz); return d; }; }
    dogu(); guney(); bati(); kuzey(); cati(); tzIc(S, o); tzCevre(S, o);
  };

  /* ================= Doğu cephesi: türbe penceresi ve çinili kapı ================= */
  function dogu() {
    const PX = 2.01, g0 = 3.7, g1 = 7.3, gt = 4.95, gd = -0.13, KX = 5.45, KW = 1.6, KY = 3.05, KH = 1.45, pen = DK(1.4, 2.63, 1.72, 3.64), goz = DK(g0, g1, -1, gt);
    tugla(ME, O.HAT + 0.1, O.H, () => [0, O.B], { delik: [pen, goz], ton: is(1) });
    kesme(ME, [-0.3, 0.55, 1.44, 1.9, O.HAT], () => [0, g0], R.kes, { en: [0.6, 1.25], delik: [DK(1.4, 2.63, 1.72, 9), DK(1.62, 2.42, -1, 1.44)], ton: (u, h) => 1 - 0.3 * Math.exp(-Math.max(0, h) / 0.35), derz: R.kesDz }); kesme(ME, [-0.3, 0.6, 1.2, 1.8, O.HAT], () => [g1, O.B], R.kes, { en: [0.6, 1.1], derz: R.kesDz });
    hatil(ME, 0, 1.4); hatil(ME, 2.63, g0); hatil(ME, g1, O.B); { const y = [[g0, -0.2], [g0, gt], [g1, gt], [g1, -0.2]]; yanlar("tzDuz", ME, y, 0, gd, kar(R.dz, 0.85)); }
    // pencere: tuğla kemer, çinili köşelik, beyaz doğrama ve levha
    { const d = -0.07, w = 0.9, y = 2.28, H = 0.58; tugla(ME, 1.72, 2.6, () => [1.4, 2.63], { delik: [KM(PX, w + 0.3, 1.6, H + 0.15, y)], ton: () => 0.94 }); const Md = (u, h, z = 0) => ME(u, h, z + d); pano("tzDuz", Md, [[1.4, 1.72], [2.63, 1.72], [2.63, 3.64], [1.4, 3.64]], -0.012, R.dz, undefined, [[[PX - w / 2, 1.73], [PX + w / 2, 1.73], ...kemerN(w / 2, H, y, 20, PX).reverse()]]); kemer(Md, PX, w / 2, H, y, 0.16, { d: 0.012, boy: 0.55 }); yanlar("tzDuz", ME, [[1.4, 1.72], [1.4, 3.64], [2.63, 3.64], [2.63, 1.72], [1.4, 1.72]], 0, d, kar(R.dz, 0.8)); yanlar("tzDuz", Md, kemerYol(PX, w, 1.72, H, y), 0, -0.12, kar(R.dz, 0.9)); gozlu(Md, PX, w, 1.72, H, y, 4, 5, -0.05, renk("#cfcabe"));
      for (const s of [-1, 1]) { const x0 = PX + s * 0.615, L = kemerN(w / 2 + 0.17, H + 0.17, y, 30, PX).filter(([u]) => (u - PX) * s >= -1e-6), a = L.slice().sort((p, q) => (q[0] - p[0]) * s); const p = [[x0, 3.2], [PX + s * 0.01, 3.2], ...a.slice().reverse(), [x0, y - 0.02]]; pano("tzPenKose", Md, p, 0.012, B, (u, h) => [Math.abs(u - PX) / 0.72, (h - 2.35) / 0.9 + 0.02]); kutu("tzSerit", Md, x0 - s * 0.02, 2.24, 0.04, 0.98, 0, 0.022, B); kutu("tzSerit", Md, PX + s * 0.3, 3.18, 0.6, 0.04, 0, 0.022, B); for (let i = 1; i < a.length; i++) { const f = ([u, h], k) => [u + (u - PX) * k, h + (h - y) * k], q = [a[i - 1], a[i], f(a[i], 0.05), f(a[i - 1], 0.05)]; Y("Serit").dort(...q.map(([u, h]) => Md(u, h, 0.02)), [i * 0.03, 0, i * 0.03 + 0.03, 0, i * 0.03 + 0.03, 1, i * 0.03, 1], B); } }
      kutu("tzBoya", ME, PX, 3.2, 1.24, 0.44, d + 0.01, 0.02, renk("#cfd2cf")); pano("tzTabela", ME, [[PX - 0.61, 3.215], [PX + 0.61, 3.215], [PX + 0.61, 3.625], [PX - 0.61, 3.625]], 0.024, B, kutuUv(PX - 0.61, PX + 0.61, 3.215, 3.625)); }
    // delikli taş lento ve altındaki ahşap kapı
    kutu("tzTas", ME, PX, 1.44, 1.3, 0.28, -0.2, 0.03, R.kes[3]); yanlar("tzTas", ME, [[1.62, 0], [1.62, 1.44], [2.42, 1.44], [2.42, 0]], 0, -0.2, kar(R.kes[1], 0.7)); kutu("tzAhsap", ME, PX + 0.01, 0, 0.8, 1.44, -0.22, -0.16, R.kapi); for (let i = -1; i <= 1; i++) for (const [h, b] of [[0.1, 0.5], [0.72, 0.62]]) kutu("tzAhsap", ME, PX + i * 0.24 + 0.01, h, 0.18, b, -0.16, -0.14, kar(R.kapi, 1.2));
    // girinti: kemer ve demir gözlü camekân
    const Mg = (u, h, d = 0) => ME(u, h, gd + d); tugla(Mg, 1.15, gt, () => [g0, g1], { delik: [KM(KX, KW * 2, KY, KH, KY), DK(4.87, g1 + 0.1, -1, 3.05)], ton: is(2) }); kesme(Mg, [-0.3, 0.4, 0.8, 1.15], () => [g0, 4.87], R.kes, { derz: R.kesDz }); kemer(Mg, KX, KW, KH, KY, 0.24, { d: 0.02 }); yanlar("tzDuz", Mg, kemerYol(KX, KW * 2, KY, KH, KY), 0.01, -0.42, kar(R.dz, 0.8));
    gozlu(Mg, KX, KW * 2, KY, KH, KY, 8, 5, -0.3, renk("#3c474e"), { cr: [0.34, 0.36, 0.37], kal: 0.05, cita: 0.045, ad: "tzBoya" }); 
    kapi(); sundurma();
    // çörten, bilgi levhası, asma saksılar
    { const p = ME(0.95, 0, 0.12); S.kutu("tzKiremit", [p[0], p[1]], e, G + 5.2, 0.42, 0.12, 0.1, renk("#6f5f52")); } kutu("tzBoya", Mg, 4.54, 1.32, 0.52, 0.7, 0, 0.03, renk("#3a8092")); pano("tzBilgi", Mg, [[4.29, 1.33], [4.79, 1.33], [4.79, 2.01], [4.29, 2.01]], 0.034, B, kutuUv(4.29, 4.79, 1.33, 2.01));
    for (const [b, h] of [[7.95, 1.95]]) { const q = P(0.16, b); S.torna("tzKiremit", q, [[0.02, G + h], [0.085, G + h + 0.02], [0.115, G + h + 0.16], [0.1, G + h + 0.16], [0.01, G + h + 0.13]], 14, R.saksi); cubuk(S, "tzDemir", [...q, G + h + 0.16], [...q, G + 2.9], 0.005, R.demir, 4); for (let i = 0; i < 14; i++) { const a = r() * PI2; cubuk(S, "tzDuz", [...q, G + h + 0.14], [q[0] + Math.cos(a) * 0.14, q[1] + Math.sin(a) * 0.14, G + h + 0.02 + r() * 0.3], 0.007, renk("#6f7a45"), 4); } }
  }
  function kapi() {
    const X = O.KP, D = 0.07, H = 3.12, M = (u, h, d = 0) => ME(X + u, h, D + d), alt = [0.3, 0.38, 0.22, 0.34], sv = R.pembe;
    // gövde ve taş etekler
    for (const s of [-1, 1]) { kutu("tzDuz", M, s * 0.955, 0, 0.83, H, -0.25, -0.004, R.siva); kutu("tzTas", M, s * 1.17, 0, 0.46, 0.16, -0.05, 0.05, R.mermer); } kutu("tzDuz", M, 0, 2.33, 1.1, H - 2.33, -0.25, -0.004, sv); kutu("tzTas", M, 0, H, 2.8, 0.08, -0.25, 0.05, R.siva);
    const kus = (ad, x0, x1, y0, per, yon) => { const u = (a) => (yon > 0 ? (a - x0) / (x1 - x0) : (x1 - a) / (x1 - x0)); pano(ad, M, [[x0, y0], [x1, y0 + 0.05], [x1, H], [x0, H]], 0.004, B, (a, h) => [u(a), h / per]); };
    // sütunçe biçimli yarım yuvarlak kiremit rengi silmeler
    const sil = (x, y0, q = 0.022, y1 = H) => { const m = 8; for (let i = 0; i < m; i++) { const a = (i / m) * Math.PI, b = ((i + 1) / m) * Math.PI, f = (t) => [x - q * Math.cos(t), 0.002 + q * 0.95 * Math.sin(t)], p = f(a), c = f(b); Y("Tugla").dort(M(p[0], y0, p[1]), M(c[0], y0, c[1]), M(c[0], y1, c[1]), M(p[0], y1, p[1]), [0, 0, 0.02, 0, 0.02, 0.7, 0, 0.7], kar(R.toprak, 1.05)); } };
    for (const s of [-1, 1]) { const f = (a, b) => (s > 0 ? [a, b] : [-b, -a]); kus("tzGenis", ...f(1.0, 1.33), alt[s > 0 ? 0 : 1], 0.725, s); kus("tzDar", ...f(0.82, 0.96), alt[s > 0 ? 2 : 3], 0.755, s); for (const [x, q] of [[0.795, 0.024], [0.98, 0.02], [1.35, 0.02]]) sil(s * x, 0.12, q); }
    // iç pano: pembe sıvalı kemer, çinili köşelikler
    const w = 0.53, y = 1.45, KHH = 0.67, W2 = 0.735, H2 = 0.86, ust = 2.33, kn = [[-w, 0], [w, 0], ...kemerN(w, KHH, y, 28).reverse()];
    pano("tzDuz", M, [[-0.78, 0], [0.78, 0], [0.78, H], [-0.78, H]], 0, sv, undefined, [kn.map(([a, b]) => [a, b + (b === 0 ? 0.001 : 0)])]); yanlar("tzSove", M, [[w, 0], ...kemerN(w, KHH, y, 28).reverse(), [-w, 0]], 0.0, -0.36, B, (p, q) => [0, p / 0.9, 0, q / 0.9, 1, q / 0.9, 1, p / 0.9]);
    for (const s of [-1, 1]) { const L = kemerN(W2, H2, y, 40).filter(([u]) => u * s >= -1e-6).sort((p, q) => (q[0] - p[0]) * s), p = [[s * 0.765, ust], [0, ust], ...L.slice().reverse(), [s * 0.765, y]]; pano("tzKapiKose", M, p, 0.008, B, (u, h) => [Math.abs(0.77 - Math.abs(u)) / 0.8, (h - 1.53) / 0.8]);
      const sr = (q) => Y("Serit").dort(...q.map(([u, h]) => M(u, h, 0.014)), [0, 0, 0.12, 0, 0.12, 1, 0, 1], [0.5, 0.62, 0.72]); for (let i = 1; i < L.length; i++) { const k = 1.055, a = L[i - 1], b = L[i], c = (v) => [v[0] * k, y + (v[1] - y) * k]; sr([a, b, c(b), c(a)]); } sr([[s * 0.735, y - 0.16], [s * 0.77, y - 0.16], [s * 0.77, ust], [s * 0.735, ust]]); sr([[0, ust - 0.035], [s * 0.77, ust - 0.035], [s * 0.77, ust], [0, ust]]); }
    // kapı kanadı: üçe dört tablalı
    const kd = -0.34, f = kf(w, KHH, y); pano("tzAhsap", M, kn, kd, R.kapi, (u, h) => [u, h]); for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) { const u = -0.33 + i * 0.33, h0 = 0.1 + j * 0.5, t = Math.min(h0 + 0.42, f(u + 0.13) - 0.05, f(u - 0.13) - 0.05); if (t - h0 < 0.1) continue; kutu("tzAhsap", M, u, h0, 0.27, t - h0, kd, kd + 0.02, kar(R.kapi, 0.86)); kutu("tzAhsap", M, u, h0 + 0.05, 0.18, t - h0 - 0.1, kd, kd + 0.035, kar(R.kapi, 1.22)); } { const p = M(-0.42, 1.0, kd + 0.03), q = M(-0.42, 1.0, kd + 0.08), z = M(-0.31, 1.0, kd + 0.08); cubuk(S, "tzDemir", p, q, 0.011, renk("#b9a574"), 6); cubuk(S, "tzDemir", q, z, 0.011, renk("#b9a574"), 6); }
    // eşik levhası, demir ızgaralı basamak
    kutu("tzBoya", M, 0, 0, 1.06, O.KAT - 0.02, -0.36, 0.05, renk("#e6e8e6")); Y("Esik").dort(M(-0.5, O.KAT - 0.015, 0.04), M(0.5, O.KAT - 0.015, 0.04), M(0.5, O.KAT - 0.015, -0.3), M(-0.5, O.KAT - 0.015, -0.3), [0, 0, 1, 0, 1, 1, 0, 1], B); for (let i = 0; i <= 8; i++) kutu("tzDemir", M, 0, 0.11, 1.15, 0.025, 0.14 + i * 0.055, 0.17 + i * 0.055, renk("#3c3a34")); for (const s of [-1, 0, 1]) for (const d of [0.16, 0.58]) kutu("tzDemir", M, s * 0.55, 0, 0.03, 0.11, d - 0.015, d + 0.015, renk("#3c3a34"));
  }
  function sundurma() { // iki ahşap direkli, dikişli sac örtü
    const b0 = 3.72, b1 = 8.85, dw = 0, on = 1.62, hw = 3.32, ho = 2.72, V = (b, k, z = 0) => W(dw + (on - dw) * k, b, hw + (ho - hw) * k + z), n = 9, c = R.sundurma; for (let i = 0; i < n; i++) { const p = b0 + ((b1 - b0) * i) / n, q = b0 + ((b1 - b0) * (i + 1)) / n, k = kar(c, 0.95 + r() * 0.1); Y("Kursun").dort(V(p, 1, 0.03), V(q, 1, 0.03), V(q, 0, 0.03), V(p, 0, 0.03), [p / 4, 0, q / 4, 0, q / 4, 0.4, p / 4, 0.4], k); Y("Ahsap").dort(V(p, 0), V(q, 0), V(q, 1), V(p, 1), [0, p, 0, q, 1, q, 1, p], kar(R.direk, 0.55)); cubuk(S, "tzKursun", V(p, 0, 0.045), V(p, 1, 0.045), 0.017, kar(c, 1.05), 5); } cubuk(S, "tzKursun", V(b1, 0, 0.045), V(b1, 1, 0.045), 0.017, c, 5);
    Y("Kursun").dort(V(b0, 1, -0.06), V(b1, 1, -0.06), V(b1, 1, 0.035), V(b0, 1, 0.035), [0, 0, 1, 0, 1, 0.02, 0, 0.02], kar(c, 0.8)); kutu("tzKursun", ME, (b0 + b1) / 2 - 0.2, hw - 0.02, b1 - b0 - 0.35, 0.16, -0.12, 0.03, c);
    for (const b of [4.12, 7.62]) { const q = P(1.42, b); S.torna("tzAhsap", q, [[0.05, G], [0.047, G + 2.72]], 10, kar(R.direk, 1.1), 1, 1); } S.kutu("tzAhsap", P(1.42, (b0 + b1) / 2), n_, G + 2.68, b1 - b0 - 0.1, 0.09, 0.09, R.direk); for (const b of [4.12, 7.62]) cubuk(S, "tzAhsap", W(1.42, b, 2.7), W(0.02, b, 2.72), 0.035, kar(R.hatil, 0.8), 6);
  }
  const n_ = n;

  /* ================= Güney, batı, kuzey ================= */
  function kemerliMoloz(M, u0, u1, z0, bos, k, u2 = u1) { moloz(M, z0, O.HAT, u0, u1, R.molS, R.molHarc, { ton: is(k), bos, boy: [0.15, 0.27], en: [0.18, 0.5] }); hatil(M, u0, u1, 0.0); if (u2 < u1) tugla(M, O.HAT + 0.1, 3.0, () => [u2, u1], { ton: is(4) }); moloz(M, O.HAT + 0.1, 3.0, u0, u2, R.molS, R.molHarc, { bos, ton: is(k + 1), boy: [0.17, 0.26] }); }
  function guney() {
    const kx = -6.8, kw = 0.98, kh = 0.4, y = O.HAT + 0.1, f = kf(kw + 0.24, kh + 0.24, y, kx), bos = (u, h, w, b) => h > O.HAT && Math.abs(u - kx) < kw + 0.24 + w * 0.6 && h - b < f(Math.max(kx - kw - 0.2, Math.min(kx + kw + 0.2, u))) - 0.03;
    kemerliMoloz(MS, -O.L, 0, 0.2, bos, 3, -4.1); kemer(MS, kx, kw, kh, y, 0.22, { d: 0.01 }); { const F = kf(kw, kh, y, kx); tugla(MS, y, y + kh, (h) => { let q = kw; while (q > 0.05 && F(kx + q) < h) q -= 0.02; return [kx - q, kx + q]; }); }
    kutu("tzDuz", MS, -O.L / 2, -0.6, O.L, 1.65, -0.05, 0.035, R.siva); tugla(MS, 3.0, O.H, () => [-O.L, 0], { ton: is(4) }); for (const [h, w] of [[1.1, 0.72], [1.55, 0.5], [2.0, 0.66]]) kutu("tzTas", MS, -w / 2, h, w, 0.42, -0.1, 0.03, R.kes[2]);
    kemer(MS, -1.88, 1.25, 1.2, 3.02, 0.2, { d: 0.022 }); // duvar yüzünde kabaran kemer izi
  }
  function bati() {
    const x = -3.7, w = 0.86, y0 = 3.2, y = 3.95, H = 0.6; kemerliMoloz(MW, -O.MB, 0, 0.1, undefined, 5); kutu("tzDuz", MW, -O.MB / 2, -0.7, O.MB, 1.42, -0.05, 0.035, R.siva); tugla(MW, 3.0, O.H, () => [-O.MB, 0], { delik: [KM(x, w, y0, H, y)], ton: is(6) }); kemer(MW, x, w / 2, H, y, 0.15, { d: 0.012, boy: 0.7 }); yanlar("tzDuz", MW, [...kemerYol(x, w, y0, H, y), [x + w / 2, y0]], 0, -0.16, R.siva); gozlu(MW, x, w, y0, H, y, 5, 7, -0.09, renk("#d9d6cd"), { cita: 0.03 }); kutu("tzDuz", MW, x, y0 - 0.08, w + 0.14, 0.08, -0.1, 0.05, R.mermer);
    cubuk(S, "tzDemir", W(-O.L - 0.05, 6.5, 0.4), W(-O.L - 0.05, 6.5, O.H), 0.035, renk("#4e4b47"), 8); // yağmur borusu
  }
  function kuzey() {
    const x = 6.7, w = 0.82, y0 = 3.25, y = 3.92, H = 0.58, gx = [5.99, 7.41], lw = 1.0, ly = O.HAT + 0.1, lh = 0.42;
    tugla(MN, O.HAT + 0.1, O.H, () => [4, O.L], { delik: [DK(gx[0], gx[1], 3.12, 4.98), KM(x, lw, ly, lh, ly)], ton: is(7) }); kesme(MN, [-0.3, 0.4, 0.92, 1.45, 1.9, O.HAT], () => [4, O.L], R.kes, { delik: [DK(x - 0.56, x + 0.56, 0.72, 2.3)], derz: R.kesDz, ton: (u, h) => 1 - 0.28 * Math.exp(-Math.max(0, h) / 0.4) }); hatil(MN, 4, x - 0.6); hatil(MN, x + 0.6, O.L);
    const Mr = (u, h, d = 0) => MN(u, h, d - 0.08); tugla(Mr, 3.12, 4.98, () => gx, { delik: [KM(x, w, y0, H, y)] }); yanlar("tzDuz", MN, [[gx[0], 3.12], [gx[0], 4.98], [gx[1], 4.98], [gx[1], 3.12], [gx[0], 3.12]], 0, -0.08, kar(R.dz, 0.8)); kemer(Mr, x, w / 2, H, y, 0.15, { d: 0.012, boy: 0.62 }); yanlar("tzDuz", Mr, [...kemerYol(x, w, y0, H, y), [x + w / 2, y0]], 0, -0.14, R.siva); gozlu(Mr, x, w, y0, H, y, 4, 6, -0.07, renk("#d9d6cd"));
    kemer(MN, x, lw / 2, lh, ly, 0.2, { d: 0.014 }); yanlar("tzDuz", MN, kemerYol(x, lw, ly, lh, ly), 0, -0.14, R.siva); gozlu(MN, x, lw, ly, lh, ly, 5, 3, -0.07, renk("#d9d6cd")); kutu("tzDuz", MN, x, O.HAT + 0.0, 1.2, 0.09, -0.1, 0.06, R.mermer);
    // taş söveli, demir parmaklıklı alt pencere
    for (const s of [-1, 1]) kutu("tzTas", MN, x + s * 0.48, 0.72, 0.16, 1.58, -0.2, 0.03, R.kes[3]); kutu("tzTas", MN, x, 2.13, 1.12, 0.17, -0.2, 0.03, R.kes[0]); kutu("tzTas", MN, x, 0.6, 1.2, 0.16, -0.2, 0.06, R.kes[3]); pano("tzKara", MN, [[x - 0.4, 0.75], [x + 0.4, 0.75], [x + 0.4, 2.14], [x - 0.4, 2.14]], -0.18); izgara(MN, x - 0.4, x + 0.4, 0.76, 2.13, -0.03);
    kutu("tzBoya", MN, 8.0, 1.85, 0.85, 0.58, 0.06, 0.36, renk("#dddfdc")); { const p = MN(8.08, 2.14, 0.365); S.b("tzKara").geo(new THREE.TorusGeometry(0.19, 0.045, 6, 20), new THREE.Matrix4().makeRotationY(Math.atan2(n[0], -n[1])).setPosition(p[0], p[2], -p[1])); }
    // giriş bölümünün kuzey yüzü ve iki kütle arasındaki dar yan
    for (const [M, a, b] of [[MK, 0, 4], [MD, -O.B, -O.MB]]) { tugla(M, O.HAT + 0.1, O.H, () => [a, b], { ton: is(8) }); kesme(M, [-0.3, 0.44, 0.96, 1.44, 1.9, O.HAT], () => [a, b], R.kesK, { derz: R.kesDz, en: [0.4, 0.8] }); hatil(M, a, b); }
  }

  /* ================= Örtü ================= */
  function cati() {
    const D = [P(0, 0), P(0, O.B), P(O.KS, O.B), P(O.KS, O.MB), P(-O.L, O.MB), P(-O.L, 0)], cc = P(...O.CC); S.silme("tzDuz", D, G + O.H, 0.05, 0.12, kar(R.dz, 0.7)); S.silme("tzKursun", D, G + O.H + 0.05, 0.12, 0.24, R.sac); S.silme("tzKursun", D, G + O.H + 0.17, 0.035, 0.28, kar(R.sac, 1.2));
    // eteği saçaktan kubbe kaidesine çıkan sac örtü
    const RB = 3.3, hb = O.H + 0.42, D2 = [[0.26, -0.26], [0.26, O.B + 0.26], [O.KS - 0.26, O.B + 0.26], [O.KS - 0.26, O.MB + 0.26], [-O.L - 0.26, O.MB + 0.26], [-O.L - 0.26, -0.26]], N = cep ? 48 : 96, isn = (t) => { const d = [Math.cos(t), Math.sin(t)]; let iyi = 1e9; for (let i = 0; i < 6; i++) { const a = D2[i], b = D2[(i + 1) % 6], ex = b[0] - a[0], ey = b[1] - a[1], px = a[0] - O.CC[0], py = a[1] - O.CC[1], q = d[0] * ey - d[1] * ex; if (Math.abs(q) < 1e-9) continue; const s = (px * ey - py * ex) / q, k = (px * d[1] - py * d[0]) / q; if (s > 0 && k >= -1e-6 && k <= 1 + 1e-6) iyi = Math.min(iyi, s); } return iyi; };
    const tt = new Set(); for (let i = 0; i < N; i++) tt.add((i / N) * PI2); for (const [a, b] of D2) tt.add((Math.atan2(b - O.CC[1], a - O.CC[0]) + PI2) % PI2); const L = [...tt].sort((a, b) => a - b); L.push(L[0] + PI2); const ds = (t, q, h) => W(O.CC[0] + Math.cos(t) * q, O.CC[1] + Math.sin(t) * q, h);
    for (let i = 1; i < L.length; i++) { const a = L[i - 1], b = L[i], qa = isn(a), qb = isn(b), c = kar(R.kursun, 0.84 + 0.05 * (i % 3)); Y("Kursun").dort(ds(a, qa, O.H + 0.2), ds(b, qb, O.H + 0.2), ds(b, Math.min(RB, qb), hb), ds(a, Math.min(RB, qa), hb), [qa / 4, a, qb / 4, b, RB / 4, b, RB / 4, a], c); } for (let i = 0; i < 40; i++) { const t = (i / 40) * PI2, q = isn(t); if (q > RB + 0.3) cubuk(S, "tzKursun", ds(t, q - 0.02, O.H + 0.225), ds(t, RB, hb + 0.02), 0.02, R.kursun, 4); }
    const K = [[RB + 0.02, G + hb - 0.1], [RB - 0.02, G + hb + 0.12], [RB - 0.14, G + hb + 0.2]]; for (let i = 0; i <= 14; i++) { const a = (i / 14) * 1.5708; K.push([Math.max(0.01, 3.12 * Math.cos(a)), G + hb + 0.2 + 1.85 * Math.sin(a)]); } S.torna("tzKursun", cc, K, cep ? 48 : 80, R.kursun, 8, 0.25); dikis(S, "tzKursun", cc, K, 28, kar(R.kursun, 1.06), { q: 0.02, i0: 2 }); for (const j of [6, 9]) { const [q, h] = K[j]; S.torna("tzKursun", cc, [[q + 0.012, h - 0.012], [q + 0.02, h], [q + 0.004, h + 0.014]], 56, kar(R.kursun, 0.8)); }
    const z = K.at(-1)[1]; S.torna("tzDemir", cc, [[0.16, z - 0.03], [0.06, z + 0.06], [0.025, z + 0.12], [0.075, z + 0.22], [0.025, z + 0.32], [0.05, z + 0.4], [0.015, z + 0.48], [0.012, z + 0.66]], 14, renk("#57544c")); S.b("tzDemir").geo(new THREE.TorusGeometry(0.075, 0.014, 6, 18, 4.9), new THREE.Matrix4().makeRotationZ(Math.PI / 2 + 0.7).setPosition(cc[0], z + 0.74, -cc[1]), renk("#57544c"));
    // hoparlör direği (kuzeybatı köşe)
    const m = P(-10.35, 7.1), t0 = G + O.H + 0.1; cubuk(S, "tzDemir", [...m, t0], [...m, t0 + 2.3], 0.025, renk("#8c8f90"), 6); for (const s of [0, 2.1, 4.2]) { const d = [Math.cos(s), Math.sin(s)]; for (const [k, q, k2, q2] of [[0.08, 0.05, 0.3, 0.09], [0.3, 0.09, 0.46, 0.2]]) { const N2 = 10, h = t0 + 2.2; for (let i = 0; i < N2; i++) { const f = (a, kk, qq) => [m[0] + d[0] * kk - d[1] * Math.cos(a) * qq, m[1] + d[1] * kk + d[0] * Math.cos(a) * qq, h + Math.sin(a) * qq], a = (i / N2) * PI2, b = ((i + 1) / N2) * PI2; Y("Boya").dort(f(a, k, q), f(b, k, q), f(b, k2, q2), f(a, k2, q2), [0, 0, 1, 0, 1, 1, 0, 1], renk("#b9bcbb")); } } }

  }
  // Çevre (30. tur): yalnız fotoğraflarda görülen parçalar
  renkAyar(o, { tzTugla: [0.9, 0.96, 1] }); // 31. tur: fotoğraftan ölçülen renk
  return cevre30(S, o, (A) => {
    // Parmaklığı saran kızıl yapraklı sarmaşık
    for (const [x, y, H] of [[9.1, 2.5, 1.9], [9.8, 3.2, 2.1], [10.5, 3.9, 2.0], [11.2, 4.6, 1.8]]) A.cali([x, y], { R: 0.62, H, n: 1250, b: 0.07, K: ["#a81f38", "#8a1a2e", "#c23348", "#74202c"].map(A.renk) });
  });
}
