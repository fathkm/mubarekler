// SEYYİD MEHMED HAYDAR DEDE KABRİ (Silivrikapı): kaldırım kenarında, pembe derzli kesme taştan küçük kademeli yer; ortada basamaklar, arka duvarda dikili beyaz taş, solda önde mermer levha.
// Dayanak: Commons'taki tek serbest fotoğraf (yoldan). Ölçüler fotoğrafın kamera çözümünden, bakış yüksekliği 1,55 m alınarak bulundu; taş sırası 21-22 cm çıktı.
// Tahminler: kaldırıma göre tam yeri, duvarların arka ve yan yüzleri. İki taştaki yazılar silinmiş ve harf harf doğrulanamıyor; yerlerine sade dal bezemesi çizildi.
// Çizilmeyen: duvarın ardında ağaçların arasında kalan ve ne olduğu seçilemeyen yeşil boyalı direk, aydınlatma direkleri, park.
// Yerel eksen: a yoldan bakanın sağına, b yola doğru, h yerden yukarı; (0, 0) soldaki kütlenin sağ kenarı ile alt basamağın yüzü.
import { yum, eskit } from "./bursa-ortak.js";
import { cubuk } from "./hudayi.js";
import { kar, PI, aralikAc, levhaM } from "./cimcime-ortak.js";
import { ot } from "./uc-kumbetler-orgu.js";
import { orgu } from "./surici-orgu.js";
import { eksen, sahneO, bosalt, takimla } from "./sahabe-ortak.js";
import { D4, kapa } from "./vezir-ortak.js";
import { Mt, T_ } from "./bursevi-hayrani-doku.js";
import { tuval, rasgele } from "./dokular.js";
import { renk } from "./yapi.js";
import { aMalzeme, iz, parke, gurCali, dalBezeme, mermerT, agacEkle } from "./bulut-a-ortak.js";

const R = { tas: T_(["#d6d0c2", "#cbc5b6", "#dfdacd", "#c4bdad", "#d0cabb"]), harc: renk("#bb9084"), ust: T_(["#cfc7b7", "#c4bcab", "#d8d1c2"]), zemin: renk("#a89a8a"), toprak: renk("#6f5f49"), pembe: T_(["#b98479", "#c08d82", "#ae796e", "#c6978c"]), bord: T_(["#aca79e", "#9f9a91", "#b6b1a8"]), mermer: renk("#eceae4"), demir: renk("#4a4743"), govde: renk("#4a3f36"), kuru: T_(["#b09a63", "#9c8652", "#c2ad76"]), ot: T_(["#7f8a48", "#8f8a52"]), incir: T_(["#6d8b62", "#7f9c74", "#587650", "#8daa84", "#4a6745"]), cali: T_(["#5e7a34", "#6f8c3e", "#4c662a", "#80a04a", "#415923"]), koyuY: T_(["#3d5637", "#4a6442", "#314730", "#5d7752", "#26392a"]), surgun: T_(["#6f9a3e", "#83ad4e"]) };
const WS = 0.88, E = 2.42, Q = 0.2, HL = 1.08, HR = 1.09, D = 0.7, HB = 1.65, XL = -1.24, XE = 2.5, LW = 1.18, S1 = 0.21, S2 = 0.42, S3 = 0.64, Y2 = 0.17, Y3 = 0.24, KA = 0.27, C0 = [0, -3.5], BR = (a) => 1.1 - 0.05 * a;

const tasT = (w, h, sira, th) => { const [c, x] = tuval(w, h), m = mermerT(th, { sik: 40, koyu: 0.08 }); x.drawImage(m, 0, 0, w, h); x.fillStyle = "rgba(236,236,232,.35)"; x.fillRect(0, 0, w, h); const q = rasgele(th); for (const [y, g, b] of sira) dalBezeme(x, w / 2, y * h, g * w, b * h, "#8b8f8e", "#a4a8a6"); for (let i = 0; i < 260; i++) { x.fillStyle = "rgba(236,234,228,.55)"; x.fillRect(q() * w, q() * h, 4 + q() * 26, 3 + q() * 9); } eskit(c, x, th + 1, 0.12); return c; };

export function seyyidMehmedHaydarDede(S) {
  const X = eksen(S, C0, 180, [4, 3], 0.06), { P, ab, W: V, g, hat, pol, t } = X, cep = !!S.cep;
  const o = sahneO(S, X, {
    yari: 2, tepe: 1.95, vakit: "ogle", icMalzeme: () => aMalzeme("hydr", S.cep, 1638, () => ({ hydrTasA: levhaM(tasT(640, 1024, [[0.2, 0.36, 0.1], [0.42, 0.36, 0.1], [0.64, 0.36, 0.1]], 91), S.cep, { roughness: 0.6 }), hydrTasB: levhaM(tasT(1280, 400, [[0.32, 0.42, 0.24], [0.68, 0.36, 0.22]], 93), S.cep, { roughness: 0.6 }), hydrYaprak: Mt({ roughness: 0.75, side: 2 }) })), icKat: g, hedefKay: P(0.65, -0.3).map((v, i) => v - C0[i]), bakisAyar: { u: 0.2, e: 0.1, d: 4.3, dik: { s: 0.15, e: 0.12, d: 6.6 } }, yayDar: [-6, 8], yama: { m: P(0.6, 0), y: 9 },
    yer: (x, y, h) => { const [a, b] = ab(x, y), yo = b > BR(a), d = Math.hypot(Math.max(0, Math.abs(a - 0.5) - 6), Math.max(0, -4 - b, b - BR(a))); return (yo ? g - 0.2 : g - 0.05) + (h - g + (yo ? 0.2 : 0.05)) * yum(0, 5, d); },
    serbest: (x, y) => { const [a, b] = ab(x, y); if (a > -LW - 0.2 && a < XE + 0.2 && b < Q + 0.15 && b > -D - KA - 0.2) return false; if (b > 0.3 && b < 10 && Math.abs(a) < 7) return true; return Math.abs(a) < 6 && b > -5 && b <= 0.3 ? false : undefined; },
    dolu: [pol([[-LW, Q], [0, Q], [0, 0], [E, 0], [XE, -D - KA], [XL, -D - KA]])], sil: () => false, alan: [["toprak", pol([[-9, 0.35], [2.55, 0.2], [2.7, -1.1], [6, -1.1], [6.2, 0.1], [10, 0.1], [10, -7], [-9, -7]])]], agac: [], yuru: [...P(1.4, 5.5), ...P(1.0, 2.8)]
  });
  o.ziyaret = () => [
    { yol: [V(2.0, 4.2, 1.55), V(1.7, 3.3, 1.55)], bak: V(0.65, -0.3, 0.95), ad: "Seyyid Mehmed Haydar Dede", yazi: "Kabri Silivrikapı’nın girişinde, duvara bitişik, üstü açık ve çevresi kapalı küçük bir yerdir. Hayatı hakkında, mezar taşındaki yazıdan başka bilgi yoktur. Taşta IV. Murad devrinde Silivrikapı’nın üstünde yaşadığı belirtilir." },
    { yol: [V(1.0, 1.9, 1.62), V(0.8, 1.05, 1.62)], bak: V(0.69, -D, 1.5), ad: "Dikili taş", yazi: "Taşının yazısını Mustafa Halim Özyazıcı yazmıştır. Yazı fotoğrafta tam okunmadığı için yerine sade dal bezemesi çizildi. Taşta 1035 (1625-26) yılı geçer; oysa Bağdat Seferi 1638’dedir. Burada bir Fâtiha okunur." },
    { yol: [V(-0.1, 2.4, 1.5), V(-0.35, 1.65, 1.4)], bak: V(-0.62, 0.2, 0.9), ad: "Mermer levha", yazi: "Taştaki yazıya göre Bağdat’ın fethedildiği saatte Silivrikapı’nın üstündeki yerinden aşağı atlamış ve fethi haber vermiştir. Levhanın yazısı silik olduğundan sade bırakıldı. Kabrin kaldırıma göre yeri yaklaşık çizildi." }
  ];
  o.insan = () => [];
  takimla(S, "hydr", o, R.zemin, R.harc, 1638); const { r, T_: T } = o, { Y, sec, pano, yanlar, kutu } = T, az_ = (n) => (cep ? Math.max(2, n >> 2) : n);
  const G = (a, b, z, q, h, n, K, by) => gurCali(S, "hydrYaprak", P(a, b), g + z, { R: q, H: h, n: az_(n), L: K, r, boy: by }), dal = (p, q, k, c = R.govde) => cubuk(S, "hydrAhsap", V(...p), V(...q), k, c, 8);

  function tas() {
    // Kaba yontulmuş taş yüz, geniş pembe derzli
    const yuz = (p, q, h0, h1, z0 = h0) => { const M = hat(p, q), l = M.l, n = Math.max(1, Math.round((h1 - h0) / 0.216)), b = (h1 - h0) / n; orgu(Y("Tas"), Y("Harc"), M, { u0: 0, u1: l, h0, h1, boy: [b * 0.999, b * 1.001], en: [0.3, 0.95], g: 0.007, kose: 0.006, oyn: 0.007, pah: 0.01, kal: [0.0, 0.012], dip: -0.006, K: R.tas, harc: R.harc, r, ince: !cep }); iz(T, "hydr", M, 0, l, z0, h1, { d: 0.018, w: 4, k: 0.35, kay: h0 }); if (h0 < 0) iz(T, "hydr", M, 0, l, 0, 0.35, { ad: "Nem", d: 0.02, w: 3, k: 0.5 }); return M; };
    const kapak = (a0, a1, b0, b1, z) => { const n = Math.max(1, Math.round((a1 - a0) / 0.7)); for (let i = 0; i < n; i++) { const w = (a1 - a0) / n, c = sec(R.ust); S.kutu("hydrTas", P(a0 + (i + 0.5) * w, (b0 + b1) / 2), t, g + z - 0.02, w - (n > 1 ? 0.012 : 0), b0 - b1, 0.02, c, 1); } Y("Harc").duz(pol([[a0, b0], [a1, b0], [a1, b1], [a0, b1]]), null, g + z - 0.004, R.harc, 4); }, Z = -0.24;
    // Sağ kütle ve basamaklar (alt basamak yüzü kütleyle aynı düzlemde)
    yuz([0, 0], [WS, 0], S1 - 0.216 * 2, S1); yuz([WS, 0], [E, 0], HR - 0.216 * 6, HR); yuz([E, 0], [E, -D - 0.02], HR - 0.216 * 6, HR); yuz([WS, -D], [WS, 0], S1, HR); kapak(WS, E, 0, -D, HR); yuz([0, -Y2], [WS, -Y2], S1, S2); yuz([0, -Y3], [WS, -Y3], S2, S3); kapak(0, WS, 0, -Y2 - 0.01, S1); kapak(0, WS, -Y2, -Y3 - 0.01, S2); kapak(0, WS, -Y3, -D, S3);
    // Sol kütle: bir karış öne çıkar
    yuz([-LW, Q], [0, Q], HL - 0.216 * 6, HL); yuz([0, Q], [0, -D], HL - 0.216 * 6, HL); yuz([-LW, -D], [-LW, Q], HL - 0.216 * 6, HL); kapak(-LW, 0, Q, -D, HL);
    // Arka duvar
    yuz([XL, -D], [XE, -D], S3 - 0.01, HB); yuz([XE, -D], [XE, -D - KA], Z, HB); yuz([XE, -D - KA], [XL, -D - KA], Z, HB); yuz([XL, -D - KA], [XL, -D], Z, HB); kapak(XL, XE, -D, -D - KA, HB);
    // Dikili beyaz taş: üst köşeleri pahlı, altta iki demir kenet
    { const M = hat([0.51, -D], [0.87, -D]), l = M.l, k = [[0, 1.27], [l, 1.27], [l, 1.8], [l - 0.055, 1.86], [0.055, 1.86], [0, 1.8]], d = 0.055; pano("hydrTasA", M, k, d, [1, 1, 1], (u, h) => [u / l, (h - 1.27) / 0.59]); yanlar("hydrMermer", M, kapa(k), d, -0.02, R.mermer); pano("hydrMermer", hat([0.87, -D], [0.51, -D]), k.map(([u, h]) => [l - u, h]).reverse(), 0.02, R.mermer); for (const u of [0.02, l - 0.02]) { let e = null; for (let i = 0; i <= 6; i++) { const f = (i / 6) * PI * 0.6, p = M(u + (u < 0.1 ? 1 : -1) * Math.sin(f) * 0.035, 1.26 + (1 - Math.cos(f)) * 0.03, d + 0.008); if (e) cubuk(S, "hydrBoya", e, p, 0.005, R.demir, 5); e = p; } } }
    // Mermer levha: sol kütlenin üst sırasında
    { const M = hat([-1.06, Q], [-0.13, Q]), l = M.l, k = D4(0, l, 0.77, 1.07); pano("hydrTasB", M, k, 0.03, [1, 1, 1], (u, h) => [u / l, (h - 0.77) / 0.3]); yanlar("hydrMermer", M, kapa(k), 0.03, 0, R.mermer); }
  }
  function yer() {
    parke(T, "Beton", V, [-6, 7, -0.2, 1.6], 0.2, 0.1, R.pembe, { der: 0.004, oyn: 0.008, atla: (a, b) => b < 0.42 - 0.02 * a + 0.05 * Math.sin(a * 3) || b > BR(a) - 0.17 }); { const y = Y("Beton"); y.duz(pol([[-6, BR(-6) - 0.1], [7, BR(7) - 0.1], [7, 0.2], [-6, 0.45]]), null, g - 0.012, R.toprak, 4); const M = hat([-6, BR(-6)], [7, BR(7)]), n = 16; for (let i = 0; i < n; i++) kutu("hydrBeton", M, ((i + 0.5) / n) * M.l, -0.35, M.l / n - 0.012, 0.37, -0.17, 0, sec(R.bord)); }
    Y("Beton").duz(pol([[-3.2, 0.52], [6, 0.35], [6, -1.2], [-3.2, -1.2]]), null, g - 0.018, R.toprak, 4); for (let i = 0; i < (cep ? 260 : 1700); i++) { const a = -3 + r() * 8.5, k = r(), b = (a < 0.02 && a > -LW ? Q : a < E && a > 0 ? 0 : -0.5) + 0.02 + k * k * (a < E && a > -LW ? 0.34 : 0.85); if (b < 0.5) ot(Y("Ot"), V(a, b, -0.03), 0.04 + r() * 0.12, r, r() < 0.8 ? R.kuru : R.ot, 4); }
    // Solda incir: iri, dilimli görünen yapraklar
    for (const [a, b, h] of [[-1.55, 0.1, 2.2], [-1.75, -0.2, 2.7], [-1.35, -0.1, 1.9], [-2.1, 0.2, 2.3]]) dal([-1.75, -0.05, -0.05], [a, b, h], 0.025); for (const [a, b, z, q, h, n] of [[-1.7, 0.15, 0.0, 0.42, 1.0, 300], [-1.65, 0.1, 0.8, 0.45, 1.0, 340], [-1.55, 0.0, 1.5, 0.5, 0.95, 380], [-1.9, 0.0, 2.0, 0.5, 0.85, 300], [-1.15, -0.55, 1.75, 0.32, 0.6, 130], [-2.3, 0.0, 0.3, 0.5, 1.6, 340], [-2.4, 0.0, 1.5, 0.5, 1.1, 280]]) G(a, b, z, q, h, n, R.incir, 0.13);
    // Sağda bodur çalı ve içinden çıkan sürgün
    for (const [a, b, q, h] of [[3.35, -0.25, 0.42, 0.8], [3.0, -0.2, 0.3, 0.55], [3.9, -0.3, 0.5, 0.95], [4.6, -0.35, 0.55, 1.0], [5.3, -0.4, 0.5, 0.9]]) { G(a, b, 0, q * 1.12, h * 1.05, 3000, R.cali, 0.06); G(a, b, 0.0, q * 0.9, h * 0.85, 900, R.incir, 0.06); } dal([3.05, -0.1, 0], [3.2, -0.05, 1.25], 0.012, renk("#7a8a4a")); G(3.17, -0.06, 0.75, 0.22, 0.6, 90, R.surgun, 0.09);
    // Duvarın ardındaki sık, koyu yeşillik (sarkan dallar)
    for (const [a, b, z, q, h, n] of [[-2.2, -2.6, 1.6, 1.0, 2.6, 1500], [-0.9, -2.9, 2.3, 0.95, 2.2, 1300], [0.3, -3.4, 2.9, 0.9, 1.8, 900], [2.2, -2.7, 1.75, 0.7, 1.6, 900], [2.6, -3.1, 2.6, 1.1, 1.9, 1300], [4.4, -3.4, 2.9, 1.1, 1.8, 1200], [-3.6, -2.4, 1.0, 1.1, 3.0, 1500]]) G(a, b, z, q, h, n, R.koyuY, 0.1); for (const [a, b, c, e] of [[-2.2, -2.6, -2.0, 2.6], [2.35, -2.75, 2.2, 2.5], [-0.8, -3.0, -0.9, 3.0], [-3.6, -2.5, -3.5, 2.4], [2.9, -3.2, 2.7, 3.2]]) dal([a, b, 0], [c, b, e], 0.05);
    // Arkada ağaçlar: kalın gövdeli büyük ağaç, sağda eğik gövdeli olan
    agacEkle(S, [["cinar", ...P(0.7, -5.2), 1.3, "mese"], ["cinar", ...P(-3.6, -4.2), 1.15, "mese"], ["cinar", ...P(4.6, -6.5), 1.25, "mese"], ["cinar", ...P(-1.6, -8.5), 1.25, "ihlamur"], ["cinar", ...P(2.6, -9.5), 1.2, "mese"], ["cinar", ...P(-6.5, -7.5), 1.2, "ihlamur"], ["cinar", ...P(8.4, -5.6), 0.95, "cinar"]]);
  }
  o.yap = () => { aralikAc(S, o, (x, y) => { const [a, b] = ab(x, y); return a > -3 && a < 5.6 && b > -2 && b < 1.6; }); bosalt(S, o, [[-6, 7, -5, 1.6]]); tas(); yer(); };
  return o;
}
