// BALABAN TEKKESİ (Üsküdar): 2009'da yenilenen üç katlı ahşap yapı; solda geri çekilen kanat, sağda payandalı çıkma, yanında tuğla duvarlı hazire ve duvar çeşmesi.
// Dayanak: Canercangul'un genel görünüş fotoğrafı ile Ahmet Yurtbakan'ın çeşme fotoğrafı (Commons, CC BY-SA 4.0), OSM'deki bina sınırı (496). Ölçüler genel fotoğraftan çözüldü; çıkmanın eğikliği de oradan geldi.
// Tahminler: hazirenin öteki duvarları, üç kabrin yeri ve biçimi, çeşmenin duvardaki yeri, yapının arka ve yan yüzleri (düz tahta kaplama bırakıldı).
import { cevreEkle, yama, serit, komsuRenk } from "./bulut-d-cevre.js";
import { rasgele, tuval } from "./dokular.js";
import { yum, eskit } from "./bursa-ortak.js";
import { cubuk } from "./hudayi.js";
import { takim } from "./tahir-zuhre-orgu.js";
import { ot } from "./uc-kumbetler-orgu.js";
import { PI, kar, yayN, malzeme, levhaM, aralikAc } from "./cimcime-ortak.js";
import { Mt } from "./bursevi-hayrani-doku.js";
import { renk, ofset, ccw } from "./yapi.js";
import { eksen, D4, sivaM, sadeKabir } from "./bulut-d-sade.js";

const T_ = (L) => L.map(renk), BORDO = T_(["#58392f", "#53352c", "#5e3f35", "#4f322a", "#5b3b31"]), PERVAZ = renk("#66432f"), KIZIL = renk("#8c5240"), KOYU = renk("#3a1c1a"), BORU = renk("#8d9592"), OLUK = renk("#59625e"), DEMIR = renk("#1c1d1e"), MERMER = renk("#d5d3cd"), TUGLA = T_(["#a2716a", "#8f625f", "#ad8078", "#9a6d62", "#7f5757", "#b08a7f"]), HARC = renk("#a89a8b"), TAS = T_(["#b4ada0", "#a39c8e", "#c2bbad", "#978f80"]), KREM = renk("#c9c9b2"), YAPRAK = T_(["#5f8a34", "#77a243", "#4b702a", "#8ab552"]);
const S0 = 2.47, WL = 4.72, F = 7.8, SK = -1.65, H1 = 3.72, H2 = 7.19, H3 = 10.14, U = [0.978, -0.207];
const levha = () => { const [c, x] = tuval(940, 280); x.fillStyle = "#e8e6e1"; x.fillRect(0, 0, 940, 280); eskit(c, x, 1635, 0.12); x.fillStyle = "#2d3336"; x.font = "600 78px Arial, sans-serif"; x.fillText("BALABAN", 48, 96, 420); x.fillText("BABA", 682, 96, 220); x.fillText("RUHUNA", 48, 196, 350); x.fillText("FATİHA", 604, 196, 298); return c; };
const mal = (cep) => malzeme("bt", cep, () => ({ btSiva: sivaM(1889, cep, { iri: 0.8, kabart: 1, eski: 0.07 }), btCam: Mt({ color: "#4a5358", roughness: 0.12, metalness: 0.4 }), btLevha: levhaM(levha(), cep), btYaprak: Mt({ roughness: 1 }), btKiremit: Mt({ roughness: 0.9 }) }));

export function balabanTekkesi(S) {
  const E = eksen(S, [2.4, 12.4], [-0.854, -0.519]), { P, W, ab, Dk, duv, g } = E, r = rasgele(1889), cep = !!S.cep, os = [[9.4, -0.6], [14, 2.9]].map((q) => ab(...q)), sag = [F + 0.1, SK + 4.9];
  const UST = [[-WL, S0], [0, S0], [0, 0], [F, SK], sag, ab(4.8, 3.5), os[0], os[1], [-WL, 8.2]], GB = [[-15.2, 6.2], [-10.5, -3.5], [2, -6.6], [9.4, -1]].map((q) => ab(...q)), HD = (s, t = 0) => [F + U[0] * s - U[1] * t, SK + U[1] * s + U[0] * t];
  const o = {
    merkez: P(3.5, 3), yari: 13, on: E.on, tepe: 11, vakit: "ogle", engeller: [], insanOto: 0, icMalzeme: () => mal(S.cep), hedefKay: [0, 0],
    yer: (x, y, h) => { const [a, b] = ab(x, y); return g - 0.05 + (h - g + 0.05) * yum(0.5, 9, Math.hypot(Math.max(0, -5 - a, a - F), Math.max(0, -3.5 - b, b - 4))); },
    dolu: [UST.map((q) => P(...q)), Dk(-16, -4.8, 3.6, 9)], sil: (b) => { const [a, q] = ab(...b.m); return (a > -5 && a < 10 && q > -1 && q < 9) || (a > -17 && a < -4.8 && q > 2 && q < 12); },
    alan: [["tasZ", Dk(-15, 9, -14, 3.6)], ["cim", ccw([P(...sag), P(...HD(0)), P(...HD(10.8)), ...GB.map((q) => P(...q))])]], agac: [["cinar", ...P(12.2, 3.2), 0.6], ["cinar", ...P(4, 10.5), 0.7]],
    yayDar: [-7, 5], bakis: { u: [0, 0], e: 0.1, d: 24 }, yuru: [...P(1, -12), ...P(1.4, -1.5)],
    insan: () => [[...P(3.6, -2.4), g, P(2.6, 0), "bagli", "genc"], [...P(6.6, -4.6), g, P(3, -1), "bagli", "amca"]]
  };
  { const [a, b] = [-0.76, -0.65]; o.bakis.u = [E.e0[0] * a + E.n0[0] * b, E.e0[1] * a + E.n0[1] * b]; }
  const ces = HD(6.8, -2.9);
  o.ziyaret = () => [
    { yol: [W(-13, -13, 1.7), W(-9.5, -10.5, 1.0)], bak: W(2.5, 0, 4.6), ad: S.t.ad, yazi: "Yapının aslı, Balaban Ahmed Baba’nın 1635’te yaptırdığı mescittir; 1764’ten sonra tekke olarak da kullanıldı. Eski bina yıkıldı, Üsküdar Belediyesi 2009’da eskisine benzer biçimde yeniden yaptı." },
    { yol: [W(-1.6, -5.4, 1.65), W(-0.6, -3.4, 1.65)], bak: W(1.6, 1, 1.9), ad: "Tekkenin kapısı", yazi: "Kapı, sokağa taşan üst katın altındadır; çıkmayı eğik ahşap payandalar taşır. Kapının üstünde iki parçalı bir kitabe vardır. Yapı bugün kültürevidir." },
    { yol: [[...P(...HD(6, -4.6)), S.h(...P(...HD(6, -4.6))) + 1.65], [...P(...ces), S.h(...P(...ces)) + 1.6]], bak: [...P(...HD(6.8)), S.h(...P(...ces)) + 1.5], ad: "Balaban Baba çeşmesi", yazi: "Hazirenin tuğla duvarındaki mermer çeşmenin levhasında “Balaban Baba ruhuna Fâtiha” yazar. Üstünü istiridye biçimli bir taç süsler." },
    { yol: [[-17.6, 5.5, S.h(-17.6, 5.5) + 1.7], [-13.7, 0.2, S.h(-13.7, 0.2) + 1.7]], bak: [0, 0, S.h(0, 0) + 0.7], ad: "Hazire", yazi: "Balaban Ahmed Baba, Şeyh Âşir Efendi ve eşi Ayşe Sıdıka Hanım hazirede yatar. Kabirlerin serbest fotoğrafı bulunmadığı için yerleri ve biçimleri burada sade ve yaklaşıktır; ziyaret duvarın önünde biter." }
  ];
  aralikAc(S, o, (x, y) => { const [a, b] = ab(x, y); return a > -26 && a < 22 && b > -24 && b < 14; });
  const T = takim(S, "bt", { r, L: TUGLA, dz: HARC }), { Y, sec, pano, yanlar, kutu } = T;
  // Yatay tahta kaplama: her sıranın alt kenarı biraz dışarıda. bos: [u0, u1, h0, h1] açıklıkları
  function tahta(M, u0, u1, h0, h1, bos = [], ton = 1) {
    const n = Math.max(1, Math.round((h1 - h0) / (cep ? 0.4 : 0.225))), d = (h1 - h0) / n, y = Y("Ahsap"); for (let i = 0; i < n; i++) { const a = h0 + i * d, b = a + d; let K = [[u0, u1]]; for (const [p, q, e, f] of bos) if (b > e + 0.02 && a < f - 0.02) K = K.flatMap(([s, t]) => (q <= s || p >= t ? [[s, t]] : [[s, p], [q, t]].filter(([v, w]) => w - v > 0.02)));
      const c = kar(sec(BORDO), ton * (0.96 + r() * 0.08)), f = r(); for (const [s, t] of K) { y.dort(M(s, a, 0.022), M(t, a, 0.022), M(t, b, 0.004), M(s, b, 0.004), [s / 2, f, t / 2, f, t / 2, f + 0.1, s / 2, f + 0.1], c); y.dort(M(s, a, 0), M(t, a, 0), M(t, a, 0.022), M(s, a, 0.022), [0, 0, 1, 0, 1, 0.01, 0, 0.01], kar(KOYU, 0.7)); y.dort(M(s, a - 0.004, 0.0235), M(t, a - 0.004, 0.0235), M(t, a + 0.012, 0.0235), M(s, a + 0.012, 0.0235), [0, 0, 1, 0, 1, 0.01, 0, 0.01], kar(KOYU, 0.45)); } }
  }
  // Giyotin pencere: pervaz, küçük gözlü iki kanat; altta demir parmaklık
  function pencere(M, u, h, w, b, { cr = PERVAZ, demir = false, perde = false } = {}) {
    const x0 = u - w / 2, x1 = u + w / 2, p = D4(x0, x1, h, h + b), q = D4(x0 - 0.12, x1 + 0.12, h - 0.12, h + b + 0.12), z = -0.13; pano("btAhsap", M, q, 0.055, cr, undefined, [p]); yanlar("btAhsap", M, [...q, q[0]], 0.055, 0, kar(cr, 0.7)); yanlar("btAhsap", M, [...p, p[0]].reverse(), 0.055, z, kar(cr, 0.6)); kutu("btAhsap", M, u, h - 0.17, w + 0.34, 0.05, 0, 0.09, cr);
    pano("btCam", M, p, z); if (perde) for (const s of [-1, 1]) pano("btSiva", M, D4(s < 0 ? x0 : x1 - w * 0.28, s < 0 ? x0 + w * 0.28 : x1, h, h + b), z + 0.004, [0.5, 0.5, 0.48]); const c = kar(PERVAZ, 0.8); for (const s of [0, 1, 2, 3]) kutu("btAhsap", M, x0 + 0.03 + ((w - 0.06) * s) / 3, h, s % 3 ? 0.03 : 0.07, b, z, z + 0.045, c); const n = demir ? 4 : 6; for (let i = 0; i <= n; i++) kutu("btAhsap", M, u, h + ((b - 0.05) * i) / n, w, i === n / 2 ? 0.075 : i % n ? 0.03 : 0.06, z, z + (i === n / 2 ? 0.07 : 0.045), c);
    if (demir) { for (let i = 1; i < 6; i++) cubuk(S, "btDemir", M(x0 + (w * i) / 6, h, 0.0), M(x0 + (w * i) / 6, h + b, 0.0), 0.008, DEMIR, 4); for (let i = 1; i < 5; i++) cubuk(S, "btDemir", M(x0, h + (b * i) / 5, 0.004), M(x1, h + (b * i) / 5, 0.004), 0.008, DEMIR, 4); }
  }
  const kosebent = (M, u, h0, h1, c = PERVAZ) => kutu("btAhsap", M, u, h0, 0.13, h1 - h0, 0, 0.05, c), kusak = (M, h, e = 0) => { kutu("btAhsap", M, 0, h - 0.09, M.l + e, 0.18, 0, 0.075, kar(PERVAZ, 0.75)); kutu("btAhsap", M, 0, h + 0.09, M.l + e + 0.05, 0.03, 0, 0.11, KOYU); };
  const boru = (K, c = BORU, q = 0.05) => { for (let i = 1; i < K.length; i++) cubuk(S, "btDemir", W(...K[i - 1]), W(...K[i]), q, c, 8); };
  // Taş kaplama kaide
  const kaide = (M, u0, u1, h = 0.45) => T.moloz(M, -0.5, h, u0, u1, TAS, renk("#8d8678"), { boy: [0.2, 0.4], en: [0.25, 0.6] });
  function yapi() {
    const sol = duv([-WL, S0], [0, S0]), adim = duv([0, S0], [0, 0]), adimA = duv([0, S0], [0, 1.6]), on = duv([0, 0], [F, SK]), alt = duv([0, 1.6], [F, SK]), son = duv([-WL, 8.2], [-WL, S0]);
    const KAT = [[H1, H2, 4.72, 1.66], [H2, H3, 8.0, 1.68]], pc = (M, x) => x - M.l / 2;
    // Üst iki kat
    for (const [h0, h1, y, b] of KAT) { const ton = h0 > 5 ? 1.12 : 0.95; for (const [M, xs, w] of [[sol, [1.8, 3.35], 0.88], [adim, [1.52], 0.86], [on, [3.69, 5.28, 6.9], 0.93], [son, [], 0]]) { tahta(M, -M.l / 2, M.l / 2, h0, h1, xs.map((x) => [pc(M, x) - w / 2 - 0.1, pc(M, x) + w / 2 + 0.1, y - 0.1, y + b + 0.1]), ton * (M === adim ? 0.85 : 1)); for (const x of xs) pencere(M, pc(M, x), y, w, b, { cr: M === adim && h0 < 5 ? KIZIL : PERVAZ }); for (const e of [-1, 1]) if (!(M === sol && e > 0) && !(M === adim && e < 0)) kosebent(M, e * (M.l / 2 - 0.06), h0, h1, h0 > 5 && M !== adim ? renk("#7d4a47") : PERVAZ); kusak(M, h0); } }
    // Zemin kat: sokağa göre eğik yüz, çift kanatlı kapı
    tahta(sol, -WL / 2, WL / 2, 0.45, H1, [1.66, 3.23].map((x) => [x - WL / 2 - 0.55, x - WL / 2 + 0.55, 0.8, 2.3])); for (const x of [1.66, 3.23]) pencere(sol, x - WL / 2, 0.9, 0.92, 1.29, { cr: KIZIL, demir: true, perde: true }); kaide(sol, -WL / 2, WL / 2); tahta(adimA, -adimA.l / 2, adimA.l / 2, 0.45, H1); kaide(adimA, -adimA.l / 2, adimA.l / 2); tahta(son, -son.l / 2, son.l / 2, 0.45, H1); kaide(son, -son.l / 2, son.l / 2); kosebent(son, son.l / 2 - 0.06, 0.45, H1); kosebent(sol, -WL / 2 + 0.06, 0.45, H1);
    const L = alt.l / 2, X = (s) => s - L; tahta(alt, -L, L, 0.45, H1, [[X(0.4), X(2.0), 0, 2.5], ...[5.45, 7.1].map((x) => [X(x) - 0.57, X(x) + 0.57, 0.76, 2.28])]); for (const x of [5.45, 7.1]) pencere(alt, X(x), 0.87, 0.95, 1.29, { cr: KIZIL, demir: true, perde: true }); kaide(alt, -L, X(0.4)); kaide(alt, X(2.0), L); for (const u of [0.12, 8.3]) kosebent(alt, X(u), 0.45, H1);
    { const p = D4(X(0.52), X(1.88), 0.06, 2.36), q = D4(X(0.38), X(2.02), 0.06, 2.52); pano("btAhsap", alt, q, 0.06, PERVAZ, undefined, [p]); yanlar("btAhsap", alt, [...p, p[0]].reverse(), 0.06, -0.2, KOYU); for (const e of [0, 1]) { const a = X(0.53 + e * 0.675), m = a + 0.33; pano("btAhsap", alt, D4(a, a + 0.665, 0.06, 2.36), -0.12, kar(KIZIL, 0.95)); for (const [y, b] of [[0.18, 0.62], [0.92, 0.5], [1.54, 0.7]]) for (const [k, z, t] of [[0, 0.02, 0.6], [0.025, 0.03, 1.15], [0.06, 0.012, 0.75], [0.085, 0.022, 1.05]]) kutu("btAhsap", alt, m, y + k, 0.5 - 2 * k, b - 2 * k, -0.12, -0.12 + z, kar(KIZIL, t)); } cubuk(S, "btDemir", alt(X(1.24), 1.12, -0.08), alt(X(1.24), 1.3, -0.08), 0.014, renk("#b09a5a"), 6); kutu("btTas", alt, X(1.2), -0.3, 1.9, 0.36, -0.2, 0.32, TAS[2]); }
    for (const e of [0, 1]) kutu("btTas", alt, X(1.27 + e * 0.5), 2.66, 0.47, 0.36, 0, 0.035, renk("#8a8468")); kutu("btCam", alt, X(2.8), 0.73, 1.17, 1.15, 0, 0.04, [0.2, 0.22, 0.2]); // okunmayan kitabe ve levha boş
    // Çıkmanın altı ve payandaları
    S.b("btAhsap").dort(W(0, 0, H1 - 0.09), W(0, 1.6, H1 - 0.09), W(F, SK, H1 - 0.09), W(F, SK, H1 - 0.09), [0, 0, 1, 0, 1, 4, 0, 4], KOYU); for (const [s, t] of [[0.35, 0.0], [2.7, 0], [4.7, 0]]) { const f = (k) => [(F * k) / alt.l, 1.6 + ((SK - 1.6) * k) / alt.l], a = f(s), bv = [0, 1].map((i) => f(s)[i]), ux = a[0] + 0.15, dis = [ux, (SK * ux) / F + 0.05]; cubuk(S, "btAhsap", W(...a, 2.35), W(...dis, H1 - 0.12), 0.07, kar(BORDO[0], 0.8), 4); cubuk(S, "btAhsap", W(...bv, 2.2), W(...bv, H1 - 0.1), 0.06, kar(BORDO[0], 0.8), 4); }
    // Görünmeyen yüzler: düz kaplama
    for (let i = 3; i < UST.length - 1; i++) { const M = duv(UST[i], UST[i + 1]); pano("btAhsap", M, D4(-M.l / 2, M.l / 2, -0.5, H3), 0, BORDO[0]); for (const h of [H1, H2]) kusak(M, h); }
    // Çatı
    const c = ccw(UST), dis = ofset(c, 0.62), ic = ofset(c, -1.9), n = c.length; for (let i = 0; i < n; i++) { const j = (i + 1) % n, A = dis[i], B = dis[j], C = ic[j], D = ic[i], M = duv(A, B), l = M.l / 2, q = (p, h) => W(...p, h), k = Math.max(1, Math.round(M.l / 0.24)); const y = S.b("btKiremit"); for (let z = 0; z < k; z++) { const t0 = z / k, t1 = (z + 1) / k, tm = (t0 + t1) / 2, m = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], cr = kar(renk("#a8604a"), 0.8 + r() * 0.4), kb = 0.05; y.dort(q(m(A, B, t0), H3 + 0.32), q(m(A, B, tm), H3 + 0.32 + kb), q(m(D, C, tm), H3 + 1.35 + kb), q(m(D, C, t0), H3 + 1.35), [0, 0, 0.1, 0, 0.1, 1, 0, 1], cr); y.dort(q(m(A, B, tm), H3 + 0.32 + kb), q(m(A, B, t1), H3 + 0.32), q(m(D, C, t1), H3 + 1.35), q(m(D, C, tm), H3 + 1.35 + kb), [0, 0, 0.1, 0, 0.1, 1, 0, 1], kar(cr, 0.75)); }
      pano("btAhsap", M, D4(-l, l, H3 + 0.02, H3 + 0.27), 0, renk("#6f4442")); Y("Ahsap").dort(q(c[i], H3 - 0.02), q(c[j], H3 - 0.02), q(B, H3 + 0.03), q(A, H3 + 0.03), [0, 0, 2, 0, 2, 0.4, 0, 0.4], kar(BORDO[0], 0.75)); cubuk(S, "btDemir", q(A, H3 + 0.28), q(B, H3 + 0.28), 0.085, OLUK, 8); } S.b("btKiremit").duz(ic.map((q) => P(...q)), null, g + H3 + 1.36, renk("#a8604a"));
    boru([[-WL + 0.5, S0 - 0.55, H3 + 0.2], [-WL + 0.28, S0 - 0.1, H3 - 0.45], [-WL + 0.28, S0 - 0.12, 0.1]]); boru([[F - 0.3, SK - 0.5, H3 + 0.2], [F - 0.22, SK - 0.08, H3 - 0.45], [F - 0.22, SK - 0.08, 0.1]]); boru([[-0.06, S0 - 0.06, H3], [-0.06, S0 - 0.06, 0.45]], PERVAZ, 0.03);
  }
  // Soldaki alçak yapı: yatay levha kaplı sağır duvar
  function krem() {
    const D = duv([-16, 3.6], [-4.8, 3.6]), l = D.l / 2; pano("btSiva", D, [[-l, -0.6], [l, -0.6], [l, 6.4], [-l, 7.1]], 0, KREM); for (let h = 2.6; h < 6.6; h += 0.62) kutu("btSiva", D, 0, h, 2 * l, 0.02, 0, 0.006, kar(KREM, 0.55)); kutu("btSiva", D, 0, 2.0, 2 * l, 0.09, 0, 0.05, kar(KREM, 0.9)); kutu("btSiva", D, l - 4.4, 0.9, 6, 1.08, 0, 0.004, renk("#c3ac98")); kutu("btCam", D, l - 2.4, 5.05, 0.42, 0.62, 0, 0.012); kutu("btSiva", D, l - 2.4, 4.95, 0.62, 0.1, 0, 0.03, KREM);
    pano("btSiva", duv([-4.8, 3.6], [-4.8, 9]), D4(-2.7, 2.7, -0.6, 6.4), 0, KREM); for (const [p, q] of [[[-4.8, 9], [-16, 9]], [[-16, 9], [-16, 3.6]]]) { const M = duv(p, q); pano("btSiva", M, D4(-M.l / 2, M.l / 2, -0.6, 6.4), 0, KREM); } S.b("btSiva").dort(W(-16.2, 3.35, 7.15), W(-4.65, 3.35, 6.45), W(-4.65, 9.1, 6.6), W(-16.2, 9.1, 7.3), [0, 0, 3, 0, 3, 1.5, 0, 1.5], renk("#9c9a94")); cubuk(S, "btDemir", W(-16.2, 3.35, 7.1), W(-4.65, 3.35, 6.4), 0.09, renk("#aeb0ac"), 8); boru([[-4.75, 3.4, 6.4], [-4.95, 3.5, 0.2]], renk("#c2bdb2"));
  }
  /* ---------- Hazire duvarı ve çeşme ---------- */
  // Tuğla duvar parçası: s0..s1 duvar boyunca; h üst kot; zemine göre
  const duvarci = (p, q) => { const M0 = duv(p, q), L = M0.l; return { L, M: (u, h, z = 0) => { const m = M0(u - L / 2, 0, z), y = S.h(...M0(u - L / 2, 0, 0).slice(0, 2)); return [m[0], m[1], y + h]; } }; };
  function orgu(M, a, b, h, ic = true) { const e = 0.19, y0 = -0.35; for (const s of ic ? [0, 1] : [0]) { const N = s ? (u, k, z = 0) => M(a + b - u, k, -2 * e - z) : M; pano("btDuz", N, D4(a, b, y0, h), 0, HARC); const n = Math.round((h - 0.0) / (cep ? 0.15 : 0.078)), d = h / n; if (!(cep && s)) for (let i = 0; i < n; i++) { let u = a - (i % 2) * 0.12; while (u < b) { const w = 0.225 + r() * 0.03, p = Math.max(a, u) + 0.007, q = Math.min(b, u + w) - 0.007, z = 0.006 + r() * 0.01; if (q - p > 0.03) Y("Duz").dort(N(p, i * d + 0.007, z), N(q, i * d + 0.007, z), N(q, i * d + d - 0.007, z), N(p, i * d + d - 0.007, z), [p / 4, i / 40, q / 4, i / 40, q / 4, (i + 0.8) / 40, p / 4, (i + 0.8) / 40], kar(sec(TUGLA), 0.85 + r() * 0.3)); u += w; } } }
    for (const [u, s] of [[a, -1], [b, 1]]) Y("Duz").dort(M(u, y0, s < 0 ? -2 * e : 0), M(u, y0, s < 0 ? 0 : -2 * e), M(u, h, s < 0 ? 0 : -2 * e), M(u, h, s < 0 ? -2 * e : 0), [0, 0, 0.1, 0, 0.1, 0.5, 0, 0.5], TUGLA[4]); for (let u = a; u < b - 0.03; u += 0.09) { const w = Math.min(0.08, b - u); kutu("btDuz", M, u + w / 2, h, w, 0.15, -2 * e - 0.05, 0.05, kar(sec(TUGLA), 0.85 + r() * 0.25)); } }
  function demir(M, a, b, h0, h1, halka = true) { const z = -0.19; for (const h of [h0 + 0.08, h1 - 0.22, h1 - 0.06]) cubuk(S, "btDemir", M(a, h, z), M(b, h, z), 0.014, DEMIR, 5); const n = Math.max(1, Math.round((b - a) / (cep ? 0.24 : 0.14))); for (let i = 0; i <= n; i++) { const u = a + ((b - a) * i) / n; cubuk(S, "btDemir", M(u, h0, z), M(u, h1 + 0.06, z), 0.009, DEMIR, 4); if (!cep) cubuk(S, "btDemir", M(u, h1 + 0.05, z), M(u, h1 + 0.14, z), 0.004, DEMIR, 4); if (halka && i < n && !cep) { const m = u + (b - a) / n / 2; for (let k = 0; k < 8; k++) { const f = (k * PI) / 4, e = f + PI / 4, q = 0.062; cubuk(S, "btDemir", M(m + q * Math.cos(f), h1 - 0.14 + q * Math.sin(f), z), M(m + q * Math.cos(e), h1 - 0.14 + q * Math.sin(e), z), 0.006, DEMIR, 3); } } } }
  function cesme(M, x) { // ölçüler çeşme fotoğrafından: levha 0,94 m, tekne ağzı yerden 0,75 m
    const N = (u, h, z = 0) => M(x + u, h, z), c = MERMER, ek = (H) => [...H, ...H.map(([a, b]) => [-a, b]).reverse()], D = (p, z, z0 = 0, k = 1) => { pano("btTas", N, p, z, kar(c, k)); yanlar("btTas", N, [...p, p[0]].reverse(), z, z0, kar(c, k * 0.8)); }, seg = cep ? 5 : 8;
    const cizgi = (K, q, z, k = 1) => { for (let i = 1; i < K.length; i++) cubuk(S, "btTas", N(...K[i - 1], z), N(...K[i], z), q, kar(c, k), seg); };
    // Gövde levhası: üstte omuzlardan taca daralır
    D(ek([[0.41, 0.45], [0.41, 1.2], [0.4, 1.27], [0.45, 1.33], [0.44, 1.38], [0.36, 1.46], [0.26, 1.52], [0.22, 1.62]]), 0.05);
    for (const s of [-1, 1]) { for (const [u, q] of [[0.375, 0.035], [0.315, 0.025]]) cizgi([[s * u, 0.5], [s * u, 1.24]], q, 0.055); kutu("btTas", N, s * 0.35, 1.23, 0.15, 0.03, 0.04, 0.1, c); kutu("btTas", N, s * 0.35, 0.47, 0.16, 0.06, 0.04, 0.1, c); // yuvarlak köşe silmeleri
      cizgi(Array.from({ length: 15 }, (_, i) => { const t = i / 14; return [s * (0.24 + 0.22 * Math.sin(t * PI * 0.55)), 1.55 - 0.25 * t - 0.03 * Math.sin(t * PI * 2)]; }), 0.028, 0.06); cizgi(Array.from({ length: 12 }, (_, i) => { const f = -0.6 + (i / 11) * PI * 1.25, q = 0.07 - i * 0.0035; return [s * (0.385 - q * Math.cos(f)), 1.35 + q * Math.sin(f)]; }), 0.018, 0.07); }
    // Dilimli yaprak yelpazesi: (0, y) tabanından; en ve boy ayrı
    const yelpaze = (y, en, boy, n, z, yon = 1) => { for (let i = 0; i < n; i++) { const f = (-1 + (2 * i) / (n - 1)) * 1.35, uc = [Math.sin(f) * en, Math.cos(f) * boy], L = Math.hypot(...uc), d = [uc[1] / L, -uc[0] / L], w = ((en + boy) * 1.42) / n / 2, m = 6, q = (t, e) => { const k = w * (0.22 + 0.78 * t) * (t > 0.99 ? 0.55 : 1), v = t > 0.99 ? 1.05 : t; return N(uc[0] * v + d[0] * k * e, y + yon * (uc[1] * v + d[1] * k * e), z + (e ? 0 : 0.02 + 0.035 * t)); };
        for (let j = 0; j < m; j++) for (const [a, b, k] of [[-1, 0, 0.86], [0, 1, 1.04]]) { const V = [q(j / m, a), q(j / m, b), q((j + 1) / m, b), q((j + 1) / m, a)]; if (yon < 0) V.reverse(); Y("Tas").dort(...V, [0, 0, 0.02, 0, 0.02, 0.05, 0, 0.05], kar(c, k)); } } };
    yelpaze(1.53, 0.28, 0.27, 9, 0.05); D(ek([[0.17, 1.27], [0.2, 1.36], [0.15, 1.44], [0.06, 1.47]]), 0.06, 0.05); yelpaze(1.43, 0.15, 0.17, 7, 0.062, -1);
    // Alt pano, yaprak alınlık ve sığ niş
    cizgi([[-0.27, 0.62], [-0.27, 1.16], [-0.2, 1.2]], 0.012, 0.055); cizgi([[0.27, 0.62], [0.27, 1.16], [0.2, 1.2]], 0.012, 0.055); yelpaze(1.09, 0.17, 0.13, 7, 0.055); { const k = yayN(0.19, 0.1, 1.0, 0, 14); pano("btTas", N, [[-0.19, 0.7], ...k, [0.19, 0.7]], 0.053, kar(c, 0.78)); cizgi([[-0.19, 0.7], ...k, [0.19, 0.7]], 0.014, 0.06); }
    cubuk(S, "btDemir", N(0, 0.98, 0.05), N(0, 0.98, 0.16), 0.014, renk("#b99a52"), 6); cubuk(S, "btDemir", N(0, 0.94, 0.15), N(0, 1.04, 0.15), 0.011, renk("#b99a52"), 6);
    const [px, py, pz] = N(0, 0, 0.2); S.torna("btTas", [px, py], [[0.29, pz - 0.25], [0.28, pz + 0.38], [0.25, pz + 0.42], [0.28, pz + 0.5], [0.33, pz + 0.64], [0.345, pz + 0.66], [0.345, pz + 0.74], [0.32, pz + 0.75], [0.29, pz + 0.74], [0.24, pz + 0.6], [0.01, pz + 0.56]], cep ? 18 : 32, c);
    kutu("btTas", N, 0, 1.8, 0.94, 0.28, 0, 0.09, c); pano("btLevha", N, D4(-0.47, 0.47, 1.8, 2.08), 0.094, [1, 1, 1], T.kutuUv(-0.47, 0.47, 1.8, 2.08));
  }
  function hazire() {
    const { M } = duvarci([F + 0.05, SK], HD(10.8)); orgu(M, 0, 0.75, 2.0); orgu(M, 1.0, 1.75, 2.0); demir(M, 0.75, 1.0, 0, 1.9, false); // kapı: iki ayak arasında demir kanat
    for (const u of [1.8, 2.95]) kutu("btDemir", M, u, 0, 0.06, 2.1, -0.22, -0.16, DEMIR); demir(M, 1.8, 2.95, 0.06, 1.95, false); orgu(M, 3.0, 4.2, 2.0); orgu(M, 4.2, 5.9, 0.95); demir(M, 4.2, 5.9, 1.1, 2.1); orgu(M, 5.9, 7.7, 1.85); cesme(M, 6.8); demir(M, 5.9, 7.7, 2.0, 2.55); orgu(M, 7.7, 10.6, 0.95); demir(M, 7.7, 10.6, 1.1, 2.1);
    const K = [HD(10.8), ...GB]; for (let i = 1; i < K.length; i++) { const { L, M: N } = duvarci(K[i - 1], K[i]); orgu(N, 0, L, 0.95, false); pano("btDuz", (u, h, z = 0) => N(L - u, h, -0.38 - z), D4(0, L, -0.3, 0.95), 0, TUGLA[1]); demir(N, 0, L, 1.1, 1.75, false); }
    // Kabirler: kaynakta adı geçen üç kişi, sade taşlar
    const q = [0.485, -0.875], yon = [-0.875, -0.485]; for (let i = 0; i < 3; i++) { const m = [q[0] * (i - 1) * 1.7, q[1] * (i - 1) * 1.7]; sadeKabir(S, "btTas", m, yon, S.h(...m) + 0.02, { r: kar(MERMER, 0.9 + 0.04 * i), bas: 1.0, baslik: i < 2 ? [[0.12, 0], [0.15, 0.03], [0.18, 0.14], [0.15, 0.26], [0.01, 0.3]] : null, w: i < 2 ? 0.26 : 0.34, kalin: i < 2 ? 0.18 : 0.09 }); }
    // Duvarı saran sarmaşık
    const yp = Y("Yaprak"); for (let i = 0; i < (cep ? 1500 : 6500); i++) { const u = r() < 0.75 ? 0.1 + r() * 5.8 : 7.7 + r() * 2.9, t = r() * 2 * PI, k = Math.sqrt(r()), h = 2.35 + 0.42 * k * Math.sin(t) + 0.12 * Math.sin(u * 2.3) - (r() < 0.16 ? r() * 0.8 : 0), z = -0.19 + 0.5 * k * Math.cos(t), l = 0.035 + r() * 0.04, a = r() * PI, d = [Math.cos(a) * l, Math.sin(a) * l], c = kar(sec(YAPRAK), 0.55 + 0.35 * (k * Math.sin(t) + 1) * 0.5 + r() * 0.35); yp.dort(M(u - d[0], h - l * 0.6, z - d[1] * 0.4), M(u + d[1], h - l * 0.2, z + d[0]), M(u + d[0], h + l * 0.8, z + d[1] * 0.4), M(u - d[1], h + l * 0.3, z - d[0] * 0.5), [0, 0, 1, 0, 1, 1, 0, 1], c); }
    for (let i = 0; i < (cep ? 80 : 260); i++) { const p = [-13 + r() * 18, -4 + r() * 10], [a, b] = ab(...p); if (b < HD(0)[1] + (a - F) * U[1] / U[0] + 0.6 || a > 19) continue; ot(Y("Ot"), [...p, S.h(...p)], 0.07 + r() * 0.1, r, YAPRAK, 4); }
  }
  o.yap = () => { yapi(); krem(); hazire(); };
  // Yağmurda koyulaşan parke meydan, sarı kılavuz şerit ve sağ arkadaki turuncu lokanta cephesi
  komsuRenk(S, (b) => { const [a, c] = ab(...b.m); return a > 10 && a < 40 && c > -14 && c < 30 ? "#e2915f" : a >= 40 && a < 75 && c > -20 && c < 45 ? "#dfe2e2" : null; });
  cevreEkle(S, o, () => { const z = (x, y) => S.h(x, y) + 0.03; yama(S, "dcParke", [P(-15, -14), P(12, -14), P(12, -1.4), P(-15, -1.4)], z, "#8d8f92"); serit(S, P(-11, -9.8), P(12, -4.2), z, 0.45, "#c39a3c"); });
  return o;
}
