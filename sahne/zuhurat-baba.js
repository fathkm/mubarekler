// ZUHÛRAT BABA KABRİ (Bakırköy): kilit taşı döşeli alanda, yeşil demir kafes içinde açık kabir; arkasında levhalı beyaz istinat duvarı ve üstünde çapraz korkuluklu set.
// Dayanak: Historianengineer'ın Commons'taki fotoğrafı (DSC_0131 mod, CC BY-SA 4.0). Kamera, kafes (6,5 x 2,85 m), kabir, duvar, levhalar ve korkuluklar bu kareden çözüldü.
// Yazı: siyah levhanın yalnız ilk ve son satırı okunuyor; aradaki satırlar ve iki açık renkli levha boş bırakıldı. Baş taşının yüzü görünmediği için düz.
// Tahminler: kayıttaki nokta yaklaşıktır; haritadaki cami duvarına sığması için kafes 5 m kadar batıya alındı, yön duvarın cami yüzüne koşut olmasından geldi. Alanın sağ arkasındaki basamaklar öne çekildi.
// Yerel eksen (M): kafesin ortası (0, 0); u bakanın sağına, d bakana doğru.
import { rasgele, tuval } from "./dokular.js";
import { cubuk } from "./hudayi.js";
import { takim } from "./tahir-zuhre-orgu.js";
import { T_ } from "./fatma-hanim-ortak.js";
import { kar, aralikAc, levhaM } from "./cimcime-ortak.js";
import { soMalzeme } from "./surici-orgu.js";
import { mermerM, yerM } from "./pasa-ortak.js";
import { yonV } from "./dort-turbe-ortak.js";
import { ot } from "./uc-kumbetler-orgu.js";
import { Mt } from "./bursevi-hayrani-doku.js";
import { cali } from "./vezir-ortak.js";
import { cepheM, molozT } from "./bulut-k-ortak.js";
import { mezarTakim } from "./bulut-k-mezar.js";
import { sokakK, agacKoy, caliKoy } from "./cevre-k.js";

const AZ = 281.3, C = [-4.5, 2], LU = 3.25, LD = 1.42, HT = 2.0, HK = 1.62, HR = 2.7; // yön; kafesin ortası, yarım boyları, üst kuşak, ara kuşak, mahya
const TV = [0.806, -0.592], WN = [-0.592, -0.806], D0 = [-5.05, -0.27]; // levhalı duvarın doğrultusu, arkaya bakan yönü ve sağ ucu
const HW = 2.5, HB = 1.9, HU = 3.85; // levhalı duvar, kafesin arkasındaki beyaz duvar ve üst set
const isit = (Q, k) => Q.map((c) => [c[0] * k, c[1] * k, c[2] * k]);
const R = { yes: T_(["#0e321d"])[0], acik: T_(["#1d5231"])[0], koyu: T_(["#10301d"])[0], tel: T_(["#223c2c"])[0], cati: T_(["#3f6a4c"])[0], plint: isit(T_(["#ffffff"]), 0.7)[0], mer: isit(T_(["#dcdcd8", "#d0d0cc"]), 1.12), beyaz: isit(T_(["#d4d5d6"]), 1)[0], ten: T_(["#d2c8b4"])[0], cit: isit(T_(["#eef0f2"]), 1.15)[0], sarma: T_(["#33492a", "#41592f", "#2a3d24", "#516a38"]), ot: T_(["#5c8a34", "#6f9c3e", "#4b7630", "#86a94c"]), bitki: T_(["#33502c", "#42633a", "#27401f"]), tugla: isit(T_(["#9a5140", "#a65b48", "#8c4838"]), 1.1), direk: T_(["#8d9396"])[0], gri: T_(["#bdb9ae"])[0] };
/* ---------- Kaplamalar ---------- */
// Boyalı beton: kalıp tahtalarının yatay izleri, dökülen boya, yağmur akıntısı
const betonT = (z, leke, tohum) => { const n = 1024, [c, x] = tuval(n), r = rasgele(tohum); x.fillStyle = z; x.fillRect(0, 0, n, n); for (let j = 0; j < 16; j++) { const y = (j * n) / 16; x.fillStyle = `rgba(${r() < 0.5 ? "60,60,58" : "255,255,255"},${0.02 + r() * 0.05})`; x.fillRect(0, y, n, n / 16); x.fillStyle = "rgba(60,58,54,.33)"; for (let X = 0; X < n; X += 40) if (r() < 0.8) x.fillRect(X, y + (r() - 0.5) * 3, 42, 1.5 + r() * 2); } for (let i = 0; i < 70; i++) { const X = r() * n, h = 60 + r() * 420, q = x.createLinearGradient(0, 0, 0, h); q.addColorStop(0, `rgba(${leke},${0.05 + r() * 0.2})`); q.addColorStop(1, `rgba(${leke},0)`); x.fillStyle = q; x.fillRect(X, 0, 3 + r() * 22, h); } for (let i = 0; i < 260; i++) { x.fillStyle = `rgba(${leke},${0.08 + r() * 0.3})`; x.beginPath(); x.ellipse(r() * n, r() * n, 1 + r() * 7, 1 + r() * 3, r() * 3, 0, 7); x.fill(); } return c; };
// Küçük dikdörtgen kilit taşları, derzlerde yosun (1,6 m'de bir yinelenir)
const kilitT = () => { const n = 1024, [c, x] = tuval(n), r = rasgele(1453), m = 16, k = 8, h = n / m, w = n / k; x.fillStyle = "#38351f"; x.fillRect(0, 0, n, n); for (let j = 0; j < m; j++) for (let i = -1; i < k; i++) { const X = (i + (j % 2) / 2) * w, v = r(), t = [70 + v * 22, 57 + v * 17, 46 + v * 13]; for (const e of [0, n]) { if (e && i >= 0) continue; x.fillStyle = `rgb(${t.map(Math.round)})`; x.fillRect(X + e + 3, j * h + 3, w - 6, h - 6); x.fillStyle = "rgba(255,240,215,.10)"; x.fillRect(X + e + 3, j * h + 3, w - 6, 4); } } for (let i = 0; i < 5200; i++) { const g = r(); x.fillStyle = g < 0.55 ? "rgba(60,48,38,.22)" : g < 0.85 ? "rgba(150,134,112,.2)" : "rgba(104,120,52,.4)"; x.fillRect(r() * n, r() * n, 2 + r() * 5, 2 + r() * 4); } return c; };
// Yer yer dökülmüş yeşil boya
const plintT = () => { const n = 512, [c, x] = tuval(n), r = rasgele(61); x.fillStyle = "#1f4a2c"; x.fillRect(0, 0, n, n); for (let i = 0; i < 700; i++) { const v = r(); x.fillStyle = v < 0.5 ? "rgba(20,48,30,.35)" : v < 0.8 ? "rgba(74,128,88,.3)" : v < 0.93 ? "rgba(120,124,104,.6)" : "rgba(196,196,180,.7)"; x.beginPath(); x.ellipse(r() * n, r() * n, 2 + r() ** 3 * 26, 1 + r() ** 3 * 9, r() * 3, 0, 7); x.fill(); } return c; };
const toprakT = () => { const [c, x] = tuval(512), r = rasgele(29); x.fillStyle = "#5d4c3a"; x.fillRect(0, 0, 512, 512); for (let i = 0; i < 3800; i++) { x.fillStyle = r() < 0.5 ? "rgba(38,28,18,.4)" : r() < 0.7 ? "rgba(150,126,96,.3)" : "rgba(96,112,48,.4)"; x.beginPath(); x.ellipse(r() * 512, r() * 512, 1 + r() * 6, 1 + r() * 4, r() * 3, 0, 7); x.fill(); } return c; };
const levhaT = () => { const w = 640, h = 640, [c, x] = tuval(w, h); x.fillStyle = "#17150f"; x.fillRect(0, 0, w, h); x.strokeStyle = "#a88a3c"; x.lineWidth = 6; x.strokeRect(14, 14, w - 28, h - 28); x.fillStyle = "#c9a545"; x.textAlign = "center"; x.textBaseline = "middle"; for (const [t, y, e] of [["ZUHURAT BABA", 0.13, 0.86], ["RUHUNA FATİHA", 0.88, 0.8]]) { x.save(); x.font = '700 84px "Arial Narrow", Arial, sans-serif'; x.translate(w / 2, y * h); x.scale((e * w) / x.measureText(t).width, 1); x.fillText(t, 0, 0); x.restore(); } return c; };
const bosT = () => { const w = 400, h = 560, [c, x] = tuval(w, h), r = rasgele(8); x.fillStyle = "#b9bcb8"; x.fillRect(0, 0, w, h); x.fillStyle = "#cfdbe4"; x.fillRect(16, 16, w - 32, h - 32); for (let i = 0; i < 40; i++) { x.fillStyle = `rgba(255,255,255,${r() * 0.16})`; x.fillRect(16 + r() * (w - 60), 16, 4 + r() * 28, h - 32); } return c; };
// Dikey asılı bayrak: uçkurluk yukarıda; ay ve yıldız kanundaki oranlarda
const bayrakT = () => { const G = 480, [c, x] = tuval(G, 1.5 * G), d = (cy, q) => { x.beginPath(); x.arc(G / 2, cy * G, q * G, 0, 7); x.fill(); }; x.fillStyle = "#c8161d"; x.fillRect(0, 0, G, 1.5 * G); x.fillStyle = "#fff"; d(0.5, 0.25); x.fillStyle = "#c8161d"; d(0.5625, 0.2); x.fillStyle = "#fff"; x.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, q = (i % 2 ? 0.125 * 0.382 : 0.125) * G; x[i ? "lineTo" : "moveTo"](G / 2 + q * Math.cos(a), 0.82 * G + q * Math.sin(a)); } x.fill(); x.fillStyle = "#eee"; x.fillRect(0, 0, G, 14); return c; };
const malz = (cep) => soMalzeme("zhb", cep, 1454, (Y) => ({ zhbMermer: mermerM(Y, 1454, "#e4e3de", 0.45), zhbBadana: yerM(Y, betonT("#dcdcda", "84,80,70", 3)), zhbSet: yerM(Y, betonT("#cbbfa6", "70,62,50", 5)), zhbKilit: yerM(Y, kilitT()), zhbToprak: yerM(Y, toprakT()), zhbMoloz: yerM(Y, molozT(7, ["#cbbb9c", "#bdac8c", "#d6c8ab", "#ae9d80"], "#8f8068")), zhbLevha: levhaM(levhaT(), cep, { roughness: 0.4 }), zhbBos: levhaM(bosT(), cep, { roughness: 0.35 }), zhbBayrak: levhaM(bayrakT(), cep, { roughness: 0.85 }), zhbPlint: yerM(Y, plintT()), zhbDemir: Mt({ roughness: 0.5, metalness: 0.15 }), zhbTelDemir: Mt({ roughness: 0.6, metalness: 0.2 }), zhbOt: Mt({ roughness: 0.8 }), zhbYaprak: Mt({ roughness: 0.8 }) }));

export function zuhuratBaba(S) {
  const cep = !!S.cep, r = rasgele(1453), g = S.ham(...C) + 0.05, M = cepheM(C, AZ, g), Q = M.q, Wp = (u, d, h) => M(u, h, d), dikMi = () => globalThis.innerWidth < globalThis.innerHeight * 0.8;
  const sw = (u, d) => { const a = u - D0[0], b = d - D0[1]; return [a * TV[0] + b * TV[1], a * WN[0] + b * WN[1]]; }, uv = (s, w) => [D0[0] + TV[0] * s + WN[0] * w, D0[1] + TV[1] * s + WN[1] * w], ge = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  // Set: levhalı duvarın ardı 2,5 m, kafesin arkasındaki duvarın ardı 1,9 m yüksek; önü düz alan
  const kot = (u, d) => { const [s, w] = sw(u, d); if (s < 0.1) return w > 0.5 ? (w > 1.75 ? HU - 0.14 : HW - 0.08) : 0; if (s < 7.1) return w > 1.6 ? HB - 0.08 : 0; return d < -7.1 ? 1.2 * ge(-7.1, -9, d) : 0; };
  const o = {
    C, g, W: (x, y, h) => [x, y, g + h], F: 0, T: (x, y) => [x, y], merkez: C, yari: 8, on: yonV(AZ - 46), tepe: 3.2, vakit: "ogle", hedefKay: [0, 0], engeller: [], insanOto: 0, icKat: g, icMalzeme: () => malz(cep), yama: { m: Q(-1, -1), y: 17 }, yayDar: [-9, 9],
    yer: (x, y, h) => { const [u, d] = M.ters(x, y), e = Math.hypot(Math.max(0, -11 - u, u - 8), Math.max(0, d - 9)), arka = Math.max(0, sw(u, d)[1] - 3), q = ge(0, 9, Math.max(e, arka)), z = g - 0.03 + kot(u, d); return z + (h - z) * q; },
    serbest: (x, y) => { const [u, d] = M.ters(x, y), [s, w] = sw(u, d); if (u > -9 && u < 7 && d < 8 && w < 3.2 && s > -8) return false; return undefined; },
    dolu: [[Q(-LU - 0.3, -LD - 0.3), Q(LU + 0.3, -LD - 0.3), Q(LU + 0.3, LD + 0.3), Q(-LU - 0.3, LD + 0.3)]], sil: () => false, alan: [["tasZ", [Q(-9, 3), Q(0, -5), Q(7, -7), Q(9, 9), Q(-9, 10)]]],
    agac: [["cam", ...Q(-4.75, -0.75), 1.75], ["cinar", ...Q(7.5, -9), 0.85], ["cinar", ...Q(9.5, -4.5), 0.8], ["cam", ...Q(-11.5, 1.5), 1.2], ["cinar", ...Q(-10, 9), 0.9]], yuru: [...Q(8, 7), ...Q(4.6, 1.6)]
  };
  o.bakisSec = () => { const k = dikMi(); o.bakis = { u: yonV(AZ - 45), e: k ? 0.32 : 0.27, d: k ? 13 : 8.8 }; }; o.bakisSec();
  o.ziyaret = () => [
    { yol: [Wp(9.5, 7.5, 1.7), Wp(5.6, 5.0, 1.7)], bak: M(-0.4, 0.95, 0), ad: "Zuhûrat Baba’nın kabri", yazi: "Kabrin üstünde bina yoktur. Mermer çerçeveli açık kabir, yeşil boyalı demir bir kafesle çevrilidir. İstanbul’un en çok ziyaret edilen kabirlerindendir; en kalabalık olduğu zaman cuma günü sela ile ezan arasıdır." },
    { yol: [Wp(4.9, 2.6, 1.65), Wp(4.95, 0.35, 1.65)], bak: M(1.4, 0.85, -0.2), ad: "Kafesin kapısı", yazi: "Kafesin kapısı kısa yüzdedir, ardında baş taşı durur. Fotoğrafta taşın yalnız yanı göründüğü için yüzü düz bırakıldı. Kapı kapalıdır; ziyaret parmaklığın önünde yapılır." },
    { yol: [Wp(4.4, 2.8, 1.65), Wp(0.6, 2.9, 1.62)], bak: M(-0.5, 0.5, 0), ad: "Huzurda", yazi: "Asıl adı ve hayatı bilinmez; hakkında yalnız rivayetler vardır. En yaygın olanına göre İstanbul kuşatmasında susuz kalan askere su dağıtan ve burada şehit düşen bir erdir. Birdenbire göründüğü için ona “Zuhûrat Baba” denmiştir. Burada bir Fâtiha okunur." },
    { yol: [Wp(-3.2, 3.6, 1.65), Wp(-4.7, 3.4, 1.65)], bak: M(-6.67, 1.8, 0.93), ad: "Levhalı duvar", yazi: "Kabrin arkasındaki beyaz duvarda üç levha asılıdır. Ortadaki siyah levhanın yalnız ilk ve son satırı okunuyor; öteki satırlar boş bırakıldı. Kabrin alandaki yeri yaklaşık olarak gösterilmiştir." }
  ];
  o.insan = () => [[...Q(4.35, -1.15), g, Q(1.5, -0.3), "dua", "amca", 1], [...Q(-4.35, 2.15), g, Q(-1, 0), "dua", "hanim", 1]];
  aralikAc(S, o, (x, y) => { const [u, d] = M.ters(x, y); return u > -12 && u < 14 && d > -8 && d < 15; });
  const T = takim(S, "zhb", { r, L: R.tugla, dz: R.gri }), { Y, pano, kutu } = T, Z = mezarTakim(S, "zhb", M, { r }), dem = (a, b, q, c, k = 4, ad = "zhbDemir") => cubuk(S, ad, M(...a), M(...b), q, c, k);
  // Düşey ya da yatay demir lama: (u, d) düzleminde x ekseni v boyunca
  const lama = (p, v, h0, h1, en, kal, c) => S.kutu("zhbDemir", Q(...p), [M.t[0] * v[0] + M.n[0] * v[1], M.t[1] * v[0] + M.n[1] * v[1]], g + h0, en, kal, h1 - h0, c);

  function kafes() {
    // Yeşil boyalı kaide
    Z.kesit("Plint", -LU, LU, -LD, LD, [[0.36, -0.3], [0.36, 0.08], [0.31, 0.15], [0.05, 0.16]], R.plint, 1.2); for (const [a, b, c, d] of [[-LU - 0.06, LU + 0.06, LD - 0.14, LD + 0.06], [-LU - 0.06, LU + 0.06, -LD - 0.06, -LD + 0.14], [-LU - 0.06, -LU + 0.14, -LD, LD], [LU - 0.14, LU + 0.06, -LD, LD]]) Z.ust("Plint", a, b, c, d, 0.16, R.plint, 1.2);
    const yuz = [[[-LU, LD], [LU, LD]], [[-LU, -LD], [LU, -LD]], [[-LU, -LD], [-LU, LD]], [[LU, LD], [LU, -LD]]];
    yuz.forEach(([a, b], k) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]), v = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], P = (s) => [a[0] + v[0] * s, a[1] + v[1] * s], H = (s, h) => { const p = P(s); return [p[0], h, p[1]]; };
      for (const h of [0.2, HK, HT]) dem(H(0, h), H(l, h), h === HT ? 0.03 : 0.024, R.yes); const n = Math.round(l / 0.3), kp = k === 3 ? [0.89, 2.07] : null; for (let i = 1; i < n; i++) { const s = (i * l) / n; if (kp && (Math.abs(s - kp[0]) < 0.07 || Math.abs(s - kp[1]) < 0.07)) continue; lama(P(s), v, 0.2, HK, 0.05, 0.012, r() < 0.75 ? R.acik : R.yes); }
      const e = cep ? 0.2 : 0.1; for (let i = 1; i < l / e; i++) dem(H(i * e, 0.2), H(i * e, HT), cep ? 0.004 : 0.0032, R.tel, 3, "zhbTelDemir"); for (let h = 0.2 + e; h < HT; h += e) dem(H(0, h), H(l, h), cep ? 0.004 : 0.0032, R.tel, 3, "zhbTelDemir");
      if (kp) { for (const s of kp) lama(P(s), v, 0.16, 1.97, 0.07, 0.07, R.yes); lama(P((kp[0] + kp[1]) / 2), v, 1.93, 1.99, kp[1] - kp[0], 0.07, R.acik); lama(P(kp[1] - 0.1), v, 1.02, 1.12, 0.09, 0.09, R.koyu); }
      if (k < 2) lama(P(l * 0.67), v, 0.16, HT, 0.05, 0.05, R.yes); });
    for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) lama([a * LU, b * LD], [1, 0], 0.16, HT + 0.02, 0.07, 0.07, R.yes);
    // Beşik çatı: uç ve orta makaslar, mahya, çapraz tel örgü
    for (const u of [-LU, 0.02, LU]) { for (const s of [-1, 1]) dem([u, HT, s * LD], [u, HR, 0], 0.028, R.acik); if (Math.abs(u) > 1) dem([u, HT, 0], [u, HR, 0], 0.024, R.yes); } dem([-LU, HR, 0], [LU, HR, 0], 0.026, R.yes);
    const e = cep ? 0.2 : 0.085, n = Math.round((2 * LU) / e), k = 0.42; for (const s of [-1, 1]) for (const yn of [-1, 1]) for (let i = -8; i < n + 8; i++) { let a = -LU + i * e, b = a + yn * k, t0 = 0, t1 = 1; const kir = (x) => (x - a) / (b - a); for (const x of [-LU, LU]) { const t = kir(x); if ((a - x) * (x > 0 ? 1 : -1) > 0) t0 = Math.max(t0, t); if ((b - x) * (x > 0 ? 1 : -1) > 0) t1 = Math.min(t1, t); } if (t1 - t0 < 0.03) continue; const q = (t) => [a + (b - a) * t, HT + (HR - HT) * t, s * LD * (1 - t)]; dem(q(t0), q(t1), cep ? 0.0045 : 0.0032, R.cati, 3, "zhbTelDemir"); }
  }
  function kabir() {
    const [a, b, c, d] = [-2.9, 2.1, -0.95, 0.81], k = 0.16, h = 0.47, m = R.mer; Z.kesit("Mermer", a, b, c, d, [[0, -0.2], [0, h - 0.05], [0.03, h - 0.05], [0.03, h]], m[1], 1.3); for (const q of [[a - 0.03, b + 0.03, d - k, d + 0.03], [a - 0.03, b + 0.03, c - 0.03, c + k], [a - 0.03, a + k, c + k, d - k], [b - k - 0.3, b + 0.03, c + k, d - k]]) Z.ust("Mermer", ...q, h, m[0], 1.3);
    Z.ust("Toprak", a + k, b - k - 0.3, c + k, d - k, h - 0.03, [0.85, 0.8, 0.75], 1.2); for (let i = 0; i < 9; i++) dem([a + 0.55 * (i + 0.6), 0.0, d + 0.002], [a + 0.55 * (i + 0.6), h - 0.05, d + 0.002], 0.003, R.gri, 3);
    Z.blok("Mermer", 1.5, 1.66, -1.02, 0.02, h - 0.02, 1.62, m[0], 1.3); Z.blok("Mermer", 1.66, 1.95, -0.92, -0.08, h, h + 0.17, m[1], 1.3);
    const Yo = Y("Ot"); for (let i = 0; i < (cep ? 40 : 130); i++) ot(Yo, M(a + 0.25 + r() * 3.9, h - 0.03, c + 0.25 + r() * 1.25), 0.07 + r() * 0.12, r, R.ot, 4); for (let i = 0; i < (cep ? 14 : 40); i++) ot(Yo, M(0.7 + r() * 0.55, h - 0.03, -0.35 + r() * 0.7), 0.4 + r() * 0.4, r, R.bitki, 5);
    // Kafese asılı bayrak
    const n = cep ? 6 : 12, B = Y("Bayrak"), F = (i, j) => M(1.28 + (0.52 * i) / n, 1.5 - (1.02 * j) / n + 0.0 * i, LD + 0.05 + 0.018 * Math.sin((i / n) * 7 + j * 0.15) * (j / n)); for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) B.dort(F(i, j + 1), F(i + 1, j + 1), F(i + 1, j), F(i, j), [i / n, 1 - (j + 1) / n, (i + 1) / n, 1 - (j + 1) / n, (i + 1) / n, 1 - j / n, i / n, 1 - j / n], [1.1, 1.1, 1.1]);
  }
  // s0..s1 arası duvar; w: ön yüzün doğrultudan geriye uzaklığı
  const duv = (s0, s1, w) => { const f = (u, h, z = 0) => { const p = uv(s0 + u, w - z); return M(p[0], h, p[1]); }; f.l = s1 - s0; return f; };
  const duzDuvar = (ad, N, h0, h1, kal, c, bol = 2.4) => { const l = N.l, F = Y(ad), D = (P, a, b) => F.dort(...P, [0, h0 / bol, a / bol, h0 / bol, a / bol, b / bol, 0, b / bol], c); D([N(0, h0), N(l, h0), N(l, h1), N(0, h1)], l, h1); D([N(l, h0), N(l, h0, -kal), N(l, h1, -kal), N(l, h1)], kal, h1); D([N(0, h0, -kal), N(0, h0), N(0, h1), N(0, h1, -kal)], kal, h1); F.dort(N(0, h1), N(l, h1), N(l, h1, -kal), N(0, h1, -kal), [0, 0, l / bol, 0, l / bol, kal / bol, 0, kal / bol], kar(c, 0.8)); };
  const citYap = (N, l, h, H = 0.95, c = R.cit) => { const n = Math.round(l / 1.75), e = l / n; for (let i = 0; i < n; i++) { const a = i * e + 0.09, b = (i + 1) * e - 0.09, q = 0.026, z = -0.1, D = (p, t) => cubuk(S, "zhbDemir", N(p[0], h + p[1], z), N(t[0], h + t[1], z), q, c, 4); D([a, 0.08], [b, 0.08]); D([a, H], [b, H]); D([a, -0.05], [a, H]); D([b, -0.05], [b, H]); D([a, 0.08], [b, H]); D([a, H], [b, 0.08]); if (i) for (const y of [0.3, 0.75]) D([a - 0.18, y], [a, y]); } };
  function duvarlar() {
    // Levhalı duvar ve üstündeki iki sıra korkuluk
    const A = duv(-7.2, 0, 0); duzDuvar("Badana", A, -0.4, HW, 0.28, R.beyaz); citYap(A, 7.0, HW); for (const [ad, s0, s1, h0, h1] of [["Bos", -3.25, -2.58, 1.4, 2.29], ["Levha", -2.42, -1.56, 1.47, 2.28], ["Bos", -1.45, -0.8, 1.41, 2.28]]) { const a = s0 + 7.2, b = s1 + 7.2, k = 0.03; pano("zhb" + ad, A, [[a, h0], [b, h0], [b, h1], [a, h1]], k, [1.05, 1.05, 1.05], (x, h) => [(x - a) / (b - a), (h - h0) / (h1 - h0)]); T.yanlar("zhbBoya", A, [[a, h0], [b, h0], [b, h1], [a, h1], [a, h0]], k, 0, R.gri); }
    const U = duv(-7.2, 0.35, 1.15); duzDuvar("Set", U, HW - 0.4, HU, 0.25, R.ten); citYap(U, 7.2, HU, 0.9);
    // Kafesin arkasındaki alçak beyaz duvar
    const K = duv(-0.02, 7.1, 1.1); duzDuvar("Badana", K, -0.4, HB, 0.25, R.beyaz); citYap(K, 7.0, HB, 1.0); kutu("zhbBoya", K, K.l / 2, HB, K.l, 0.05, -0.28, 0.03, kar(R.gri, 0.8));
    // Moloz taş duvar, sarmaşık, aydınlatma direği
    const G = duv(1.0, 7.3, 2.75); duzDuvar("Moloz", G, HB - 0.3, HB + 1.75, 0.2, [1.05, 1.02, 0.98]); for (const [s, h, q] of [[1.0, 0.8, 0.75], [1.9, 1.5, 0.7], [2.7, 1.75, 0.55], [0.6, 1.6, 0.8]]) cali(S, "zhb", Q(...uv(s, 2.65)), g + HB + h - 0.6, { R: q, H: q * 1.25, n: cep ? 220 : 800, L: R.sarma, r, boy: 0.07, ic: kar(R.sarma[2], 0.5) });
    { const p = uv(3.4, 1.7); dem([p[0], HB - 0.2, p[1]], [p[0], HB + 6.2, p[1]], 0.05, R.direk, 8); dem([p[0], HB + 6.15, p[1]], [p[0] + 0.7, HB + 6.35, p[1] + 0.5], 0.03, R.direk, 6); dem([p[0] + 0.65, HB + 6.32, p[1] + 0.46], [p[0] + 1.0, HB + 6.36, p[1] + 0.72], 0.07, R.direk, 6); }
    // İki tuğla ayak arasında kemerli mermer taş
    const N = duv(5.35, 6.9, 1.95); for (const u of [0.18, 1.32]) { T.kutu("zhbDuz", N, u, HB - 0.1, 0.34, 1.35, -0.17, 0.17, R.gri); T.tugla((a, h, z = 0) => N(u + a, h, z + 0.172), HB - 0.05, HB + 1.22, () => [-0.17, 0.17]); T.tugla((a, h, z = 0) => { const v = N(u - 0.172 - z, h, a); return v; }, HB - 0.05, HB + 1.22, () => [-0.17, 0.17]); T.kutu("zhbBoya", N, u, HB + 1.24, 0.42, 0.08, -0.21, 0.21, R.koyu); }
    { const P = [[0.4, HB], [1.1, HB], ...Array.from({ length: 15 }, (_, i) => { const a = (i / 14) * Math.PI; return [0.75 + 0.35 * Math.cos(a), HB + 1.15 + 0.42 * Math.sin(a)]; })]; pano("zhbMermer", N, P, 0.06, R.mer[0]); T.yanlar("zhbMermer", N, [...P, P[0]], 0.06, -0.06, R.mer[1]); for (const q of [0.2, 0.13]) for (let i = 0; i < 20; i++) { const a = (i / 20) * 6.2832, b = ((i + 1) / 20) * 6.2832; cubuk(S, "zhbMermer", N(0.75 + q * Math.cos(a), HB + 1.13 + q * Math.sin(a), 0.062), N(0.75 + q * Math.cos(b), HB + 1.13 + q * Math.sin(b), 0.062), 0.014, R.mer[1], 5); } }
    // Sağ arkada alçak beton duvar, basamaklar
    Z.blok("Set", 1.0, 3.9, -6.5, -6.28, -0.3, 1.26, R.gri, 2.4); Z.blok("Badana", 3.9, 4.0, -6.55, -6.24, -0.3, 1.24, R.beyaz, 2.4); for (let i = 0; i < 6; i++) Z.blok("Set", 0.75, 2.05, -7.9 - i * 0.3 - 0.4, -7.6 - i * 0.3, -0.3, 0.2 * (i + 1), R.gri, 2.4); Z.blok("Badana", 2.05, 4.7, -8.1, -7.9, -0.3, 1.25, R.beyaz, 2.4); Z.blok("Set", 4.7, 6.7, -8.2, -8.0, -0.3, 1.0, kar(R.gri, 0.75), 2.4);
  }
  function zemin() {
    const F = Y("Kilit"), D = (P, b = 1.6) => F.dort(...P.map((p) => M(p[0], 0.0, p[1])), P.flatMap((p) => [p[0] / b, p[1] / b]), [1, 1, 1]), e = uv(-7.2, 0), f = uv(7.1, 1.1); D([[-11.5, 9], [8, 9], [8, 1], [-11.5, 1]].map(([u, d]) => [u, d])); // ön alan
    D([[e[0], 1], [8, 1], [f[0], f[1]], [D0[0] - 0.3, D0[1] - 0.2]]); D([[8, 1], [8, -7.2], [f[0], -7.2], [f[0], f[1]]]); D([[D0[0] - 0.2, D0[1]], [0, 0], [f[0], f[1]], uv(0, 1.1)]);
    const Yo = Y("Ot"); for (let i = 0; i < (cep ? 90 : 420); i++) { const s = r(), p = s < 0.35 ? uv(-7 + r() * 7, 0.45 + r() * 0.6) : s < 0.75 ? uv(0.4 + r() * 6.6, 1.5 + r() * 1.1) : uv(-7 + r() * 7, 1.6 + r() * 1.2), h = s < 0.35 ? HW - 0.08 : s < 0.75 ? HB - 0.08 : HU - 0.12; ot(Yo, M(p[0], h, p[1]), 0.14 + r() * 0.2, r, R.ot, 6); }
    for (const [s0, s1, w] of [[-7, 0, -0.03], [0.2, 7, 1.06]]) for (let i = 0; i < (cep ? 12 : 40); i++) { const p = uv(s0 + r() * (s1 - s0), w); ot(Yo, M(p[0], 0, p[1]), 0.05 + r() * 0.09, r, R.ot, 4); }
  }
  o.yap = () => { kafes(); kabir(); duvarlar(); zemin(); }; 
  // Kabrin sağ arkasındaki ağaçlı yamaç
  { const once = o.yap; o.yap = () => { once(); const A2 = sokakK(S, 538); for (const [u, d, h] of [[3.4, -4.8, 7.5], [5.4, -5.2, 9], [7.4, -4.3, 8]]) A2.kuruAgac(Q(u, d), h, {}); caliKoy(S, [[Q(4.4, -4), 1.1], [Q(6.4, -3.9), 1.2], [Q(2.2, -4.4), 1.0]]); }; }
  return o;
}
