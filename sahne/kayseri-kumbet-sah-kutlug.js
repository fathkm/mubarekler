// ŞAH KUTLUĞ HATUN KÜMBETİ, Kayseri, 1349-50: dikdörtgen gövdenin güneyindeki kare bölümü taş külah örter; güney yüzünde şehrin en süslü taçkapılarından biri, öteki üç yüzde iki katlı pencereler.
// Dayanak: Dosseman'ın Commons'taki fotoğrafları (CC BY-SA 4.0). Yer, yön ve plan ölçüsü haritadan; düşey ölçüler fotoğraf oranından.
// Mermer kitabe fotoğraflarda satır satır okunamadı, yerine bezeme kondu. Bezeme şeritleri örneğe bakılarak yeniden çizildi, birebir kopya değildir. İç fotoğraf bulunamadı; ziyaret kapıda biter.
import { cevre30 } from "./bulut-d-cevre30.js";
import { skMalzeme } from "./kayseri-kumbet-sah-kutlug-doku.js";
import { kur, seyrelt, kavsaraN, sivriF, sivriN, kemerYolu, cerceveYolu, lekeTon, ag, T_, kar, sirala, yum, renk, YESIL, profil, PI2 } from "./kayseri-kumbet-ortak.js";
import { kabaKal } from "./bulut-d-tas32.js";

const ACIK = T_(["#9d907f", "#a39685", "#988b7b", "#9b8f81", "#a79a89", "#9f9281"]), KAHVE = T_(["#957860", "#8f725a", "#9b7f68", "#977a62"]), GRI = T_(["#8b8378", "#847c71", "#928a7f"]), KUL = T_(["#7f6f5f", "#867666", "#786859", "#8b7b6b", "#7d6e61"]), OY = T_(["#9a8a77", "#958572", "#9f8f7c", "#91816f"]);
const W = 4.42, D = 5.84, H1 = 7.3, TEP = 7.86, AP = 3.5, KD = 1.72, KS1 = 9.12, KT = 15.6;
const MK = [[3.83, 0.7], [4.03, 0.67], [4.3, 0.58], [4.58, 0.4], [4.92, 0.1], [5.23, 0]], NW = 0.7, ND = -0.74, KW = 0.43, KY = 1.98, KU = (u) => KY + 0.3 * Math.sqrt(Math.max(0, 1 - (u / KW) ** 2)), ES = 0.45;

export function sahKutlug(S) {
  const C = [1.95, 9.8], A = 170, g = S.ham(...C) + 0.03, K = kur(S, { C, A, g, tohum: 1349, derz: renk("#8b7f71"), tas: ACIK }), { Y, sec, P, r, kenar, orgu: orguDuz, silme, kutu, yanlar, pano, cep, W: N, ic } = K, p = K.kare(W, D), oc = (n = 1) => kar(sec(OY), n * (0.95 + r() * 0.1)), FX = W + 2.3, F0 = D + 2.6, F1 = D + 2.1;
  const kk = kabaKal(0.045), orgu = (M, H, U, c, a = {}) => orguDuz(M, H, U, (...q) => kar(c(...q), 0.92 + 0.16 * r()), { kal: kk, ...a, dd: Math.max(a.dd || 0, 0.02) }); // taşlar tek tek taşar
  const mal = () => skMalzeme(S.cep);
  const serbest = (X, Z) => { const [u, d] = ic(X, Z); return Math.abs(u) < FX + 0.4 && d < F0 + 0.4 && d > -F1 - 0.4 ? false : undefined; };
  const o = {
    merkez: C, yari: 7.6, on: K.n0, serbest, ic, P, T: P, tepe: KT, vakit: "ogle", engeller: [], dolu: [p], yer: (x, y, h) => g + (h - g) * yum(15, 42, Math.hypot(x - C[0], y - C[1])),
    sil: (b) => Math.hypot(b.m[0] - C[0], b.m[1] - C[1]) < 8 || ((q) => Math.abs(q[0]) < 15 && q[1] > 0 && q[1] < 21)(ic(...b.m)) || /Kutlu[gğ]/i.test(b.ad || ""),
    alan: [["tasZ", [P(-FX, F0), P(FX, F0), P(FX, 2), P(W, 2), P(W, D), P(-W, D), P(-W, 2), P(-FX, 2)]], ["cim", [P(-FX, 2), P(-W, 2), P(-W, -D), P(W, -D), P(W, 2), P(FX, 2), P(FX, -F1), P(-FX, -F1)]], ["tasZ", [P(-FX - 2.6, F0 + 4.2), P(FX + 2.6, F0 + 4.2), P(FX + 2.6, F0), P(-FX - 2.6, F0)]], ["tasZ", [P(-FX - 2.4, F0), P(-FX, F0), P(-FX, -F1 - 2.2), P(-FX - 2.4, -F1 - 2.2)]], ["tasZ", [P(FX, F0), P(FX + 2.4, F0), P(FX + 2.4, -F1 - 2.2), P(FX, -F1 - 2.2)]]],
    agac: [["cinar", ...P(-FX - 6, -10.5), 0.85], ["cinar", ...P(-FX - 5, -5), 0.9], ["cinar", ...P(FX + 6, -14), 0.85], ["cinar", ...P(FX + 5.4, -9), 0.8], ["cinar", ...P(-2, -F1 - 7), 0.85], ["cinar", ...P(5, -F1 - 8), 0.8]],
    bakis: { u: K.n0.map((v, i) => v * Math.cos(0.36) + K.t0[i] * Math.sin(0.36)), e: 0.05, d: 20.5 }, yuru: [...P(2, 17), ...P(0, D + 1)], icMalzeme: mal
  };
  seyrelt(S, o, 17);
  o.ziyaret = () => [
    { yol: [N(10, 18, 1.8), N(7.5, 15.5, 1.7)], bak: N(0, 1, 5.4), ad: "Şah Kutluğ Hatun Kümbeti", yazi: "Şah Kutluğ Hatun 1349-50'de kendisi ve vefat eden iki emir, Bahşayiş ile Haydar Bey için yaptırmıştır. Yapı iki bölümlüdür: güneydeki kare bölümü taş külah, kuzeydeki uzun bölümü tonoz örter." },
    { yol: [N(1.5, 14.6, 1.8), N(0.2, 12.6, 1.7)], bak: N(0, D, 4), ad: "Taçkapı", yazi: "Şehrin en süslü kapılarından sayılır. İki yanında altıgenlerden ve yıldızlardan örülmüş oyma kuşaklar yükselir. Soldaki kuşağın orta kısmı onarımda düz taşla kapatılmıştır." },
    { yol: [N(0.6, 11.8, 1.7), N(0.5, 11, 1.65)], bak: N(0, D, 4.9), ad: "Kemer ve mukarnas", yazi: "Kapı kemerini küçük mukarnas gözlerinden bir halka çevirir. Halkanın içi geometrik bir geçmeyle doludur; ortasında dört sıra mukarnas, sıralarından birinde yelpaze oymaları vardır." },
    { yol: [N(0.4, 9.4, 1.7), N(0.15, 8.6, 1.65)], bak: N(0, D - 0.6, 2.6), ad: "Kapının üstü", yazi: "Dilimli kapı kemerinin üstünde ışın gibi açılan dört oyuk, onların üstünde yıldızlı bir geçme kuşak durur. İki yandaki direkleri kıvrık dallar kaplar." },
    { yol: [N(1.0, 11.4, 1.65), N(1.2, 13, 1.65)], bak: N(0, D, 6.4), ad: "Mermer kitabe", yazi: "Beyaz mermer kitabe yapılış yılını bildirir. Satırlarını fotoğraftan okuyamadığımız için modelde yerine bezeme koyduk. Bir okumaya göre iki emir Şah Kutluğ Hatun'un oğullarıdır; mezar taşlarına dayanan başka bir okumada Bahşayiş torunudur." },
    { yol: [N(-10.5, 3, 1.7), N(-9, 0.6, 1.65)], bak: N(-W, 0, 2.7), ad: "Batı penceresi", yazi: "Yan yüzlerin pencereleri iki katlıdır. Buradaki üst pencerenin alınlığı dallarla oyulmuş, kemeri iri taç yapraklarıyla çevrilmiştir." },
    { yol: [N(-4, -10, 1.7), N(-0.9, -9.6, 1.65)], bak: N(0, -D, 4), ad: "Kuzey yüzü", yazi: "Kuzeydeki yüksek pencere yuvarlak kemerlidir; iki yanında küçük konsollar çıkar. Yapının çevresini saran evler 1992'de kaldırılmıştır." },
    { yol: [N(2.4, 12.5, 2.2), N(0, 10.2, 1.9)], bak: N(0, D, 2.4), ad: "Kapının önünde", yazi: "Şah Kutluğ Hatun, Bahşayiş ve Haydar Bey bu kapının ardında yatar. İç fotoğraf bulamadığımız için ziyaret burada biter. Ruhlarına Fâtiha." }
  ];
  o.insan = () => [[...P(1.3, F0 + 1.3), S.h(...P(1.3, F0 + 1.3)), P(0, D), "dua", "amca"], [...P(-3.6, F0 + 1.5), S.h(...P(-3.6, F0 + 1.5)), P(0, D), "bagli", "hanim"]];
  o.yap = () => { duvarlar(); ust(); tackapi(); bati(kenar(p[3], p[0])); dogu(kenar(p[1], p[2])); kuzey(kenar(p[2], p[3])); cevre(); };

  function duvarlar() {
    const PEN = { 1: [[0.42, 0.42, 1.55], [0.42, 1.95, 3.5]], 2: [[0.45, 0.42, 1.6], [0.45, 2.0, 4.3]], 3: [[0.425, 0.4, 1.6], [0.425, 1.95, 3.5]] };
    for (let k = 0; k < 4; k++) { const M = kenar(p[k], p[(k + 1) % 4]), t = lekeTon(k * 1.9, 0.2, 0.8), f = k * 7.3;
      const c = (z, u, h) => { const q = Math.sin(u * 1.3 + f) * Math.sin(h * 1.7 + f) + Math.sin(u * 0.55 - h * 0.8 + f) * 0.6; return kar(sec(h < 0.9 && z() < 0.7 ? GRI : z() < (q > 0.6 ? 0.5 : 0.03) + (h > 3.9 && h < 5.1 ? 0.5 : 0) ? KAHVE : ACIK, z), (0.955 + z() * 0.07) * t(u, h)); };
      orgu(M, sirala(0.44, H1 + 0.04, 0.375), [-M.w, M.w], c, { en: [0.5, 1.1], delik: k ? PEN[k].map(([w, a, b]) => ({ u0: -w, u1: w, alt: a, ust: k === 3 && b === 3.5 ? (u) => 3.48 + Math.sqrt(Math.max(0, 0.185 - u * u)) : () => b })) : [{ u0: -1.15, u1: 1.15, alt: -9, ust: () => 6.83 }] });
      K.eskime(M, [-M.w, M.w], { ust: H1 + 0.02, boy: 1.9, bosU: k ? null : [-1.88, 1.88], alt: 0.46, boy2: 1.2, bosA: k ? [-0.68, 0.68] : [-1.88, 1.88] });
      orgu((u, h, d = 0) => M(u, h, d + 0.07), [-0.6, 0, 0.3], [-M.w - 0.07, M.w + 0.07], (z) => kar(sec(GRI, z), 0.915 + z() * 0.12), { en: [0.6, 1.2], delik: k ? [] : [{ u0: -0.95, u1: 0.95, alt: -9, ust: () => 9 }] }); }
    silme(p, g, [[0.07, 0.29, 0.8], [0.12, 0.3, 1], [0.13, 0.36, 1.08], [0.08, 0.42, 1.02], [0.03, 0.46, 0.85], [-0.02, 0.47, 0.8]], (z) => kar(sec([...ACIK, ...GRI], z), 0.927 + z() * 0.086), { blok: 1, bos: (j) => (j ? null : [-0.95, 0.95]) });
  }
  function ust() {
    silme(p, g, [[0, H1, 0.65], [0.05, H1 + 0.02, 0.95], [0.085, H1 + 0.07, 1.08], [0.085, H1 + 0.14, 1.02], [0.05, H1 + 0.18, 0.7], [0.06, H1 + 0.27, 0.75], [0.13, H1 + 0.29, 1], [0.17, H1 + 0.36, 1.08], [0.17, H1 + 0.45, 1.02], [0.2, H1 + 0.47, 0.7], [0.2, H1 + 0.53, 0.95], [-0.1, H1 + 0.55, 0.8]], (z) => kar(sec(ACIK, z), 0.872 + z() * 0.096), { blok: 1.25 });
    // Silmeleri bağlayan düğümler ve üstteki ince sac
    for (let k = 0; k < 4; k++) { const M = kenar(p[k], p[(k + 1) % 4]), n = k % 2 ? 7 : 5; for (let i = 0; i < n; i++) { const u = -M.w + ((i + 0.5) * 2 * M.w) / n; kutu("kyDuz", M, u, H1 + 0.06, 0.09, 0.32, 0.03, 0.115, kar(ACIK[i % 6], 0.95)); kutu("kyDuz", M, u + 0.05, H1 + 0.14, 0.2, 0.09, 0.03, 0.1, kar(ACIK[i % 6], 0.9)); } }
    silme(p, g, [[0.19, TEP - 0.02], [0.23, TEP - 0.02], [0.23, TEP + 0.01], [-0.3, TEP + 0.05]], () => renk("#4b4d4c"), { blok: 9, ad: "Demir" }); Y("Duz").duz(K.kare(W - 0.1, D - 0.1), null, g + TEP + 0.03, renk("#77706a"));
    const m = P(0, KD), p8 = K.cokgen(8, AP, 0, m), c = (z) => kar(sec(ACIK, z), 0.902 + z() * 0.077); for (let k = 0; k < 8; k++) { const M = kenar(p8[k], p8[(k + 1) % 8]); orgu(M, sirala(TEP - 0.02, KS1 - 0.24, 0.4), [-M.w, M.w], c, { en: [0.5, 1.05] }); }
    silme(p8, g, [[0, KS1 - 0.27, 0.65], [0.05, KS1 - 0.25, 0.95], [0.08, KS1 - 0.2, 1.08], [0.05, KS1 - 0.14, 0.8], [0.06, KS1 - 0.12, 0.7], [0.14, KS1 - 0.08, 1.05], [0.16, KS1 - 0.03, 1], [0.2, KS1 - 0.02, 0.7], [0.2, KS1 + 0.02, 0.95], [-0.05, KS1 + 0.03, 0.8]], c, { blok: 0.95 });
    K.kulah(8, AP + 0.2, KS1 + 0.02, KT, (z) => kar(sec(z() < 0.07 ? ACIK : KUL, z), 0.897 + z() * 0.106), { m, sira: 0.3, en: [0.45, 1.05] });
  }
  /* ================= Taçkapı ================= */
  function tackapi() {
    const M = kenar(p[0], p[1]), Mi = (u, h, d = 0) => M(u, h, d - 0.1), c0 = OY[0], AW = 1.15, RW = 0.88, RY = 4.5, RH = 1.06, cs = (z) => kar(sec(OY, z), 0.932 + z() * 0.096), t = lekeTon(3, 0.3, 0.6);
    // Dış çerçeve ve düz üst kuşak
    profil(Y("Duz"), M, cerceveYolu(1.86, 0.45, 7.21), [[-0.02, 0.002, 0.55], [0, 0.05, 0.95], [0.05, 0.075, 1.1], [0.09, 0.05, 0.95], [0.1, 0.012, 0.6]], ACIK[1]); kutu("kyTas", M, 0, 6.87, 3.5, 0.23, -0.02, 0.03, kar(ACIK[4], 1)); for (const e of [-1, 1]) yanlar("kyDuz", M, [[e * AW, 0], [e * AW, 6.83]], 0.03, -0.12, kar(c0, 0.8)); yanlar("kyDuz", M, [[-AW, 6.83], [AW, 6.83]], 0.03, -0.12, kar(c0, 0.55));
    // Oyma kuşaklar; soldakilerin ortası düz onarım taşı
    const kusak = (e, x0, en, y0, y1, ad, d) => K.serit(M, e > 0 ? [[x0, y0], [x0, y1]] : [[-x0, y1], [-x0, y0]], en, d, ad, oc(), y0 * 0.7); for (const [x0, en, ad, d] of [[1.75, 0.255, "yildiz", 0.022], [1.485, 0.335, "altili", 0.03]]) { for (let h = 0.62; h < 6.8; ) { const y = Math.min(6.84, h + 0.62 + r() * 0.4); kusak(1, x0, en, h, y - 0.006, ad, d); h = y; } for (let h = 3.05; h < 6.8; ) { const y = Math.min(6.84, h + 0.62 + r() * 0.4); kusak(-1, x0, en, h, y - 0.006, ad, d); h = y; } kusak(-1, x0, en, 0.75, ad === "yildiz" ? 1.95 : 2.1, ad, d); } for (const e of [-1, 1]) for (const x of [1.76, 1.487, 1.152]) kutu("kyDuz", M, e * x, 0.5, 0.022, 6.33, 0, 0.045, kar(c0, 1));
    // İç alan: kemerin üstündeki taşlar, dar kenar şeritleri
    orgu(Mi, sirala(4.4, 6.84, 0.33), [-AW, AW], cs, { en: [0.4, 0.8], delik: [{ u0: -AW + 0.001, u1: AW - 0.001, alt: -9, ust: sivriF(AW, 1.36, RY) }] }); orgu(Mi, sirala(0, 3.5, 0.38), [-AW, AW], (z, u, h) => kar(cs(z), t(u, h)), { en: [0.2, 0.45], delik: [{ u0: -NW, u1: NW, alt: -9, ust: () => 9 }] }); for (const e of [-1, 1]) kutu("kyTas", Mi, e * (AW - 0.13), 3.45, 0.26, 1.1, -0.06, -0.002, oc(0.9));
    const hal = kemerYolu(RW, RH, RY, 3.5, 40).reverse(); K.gozSerit(Mi, hal, 0.16, 0.2, 0.0, 0.1, oc(), { ek: 0.05, w: 0.8 }); K.gozSerit(Mi, hal.map(([x, y]) => [x * 1.16, y + (y > RY ? (y - RY) * 0.14 : 0)]), 0.13, 0.2, 0.07, 0.19, oc(1.04), { ek: 0.05, w: 0.8 }); profil(Y("Duz"), Mi, kemerYolu(RW, RH, RY, 3.5, 40), [[-0.03, 0.002, 0.6], [-0.025, 0.03], [0.0, 0.03, 1.05], [0.006, -0.02, 0.6]], c0);
    // Yıldız geçmeli köşelik
    const kv = kavsaraN(MK, 170), cg = (u, h) => [u / 0.6, h / 0.6], CP = (F, q, d, n = 1) => pano("kyGecme", F, q, d, oc(n), cg); pano("kyDuz", Mi, [[-AW, 3.4], [-RW + 0.02, 3.4], [-RW + 0.02, RY], ...sivriN(RW - 0.02, RH - 0.02, RY, 40).slice(1, -1), [RW - 0.02, RY], [RW - 0.02, 3.4], [AW, 3.4], [AW, RY], ...sivriN(AW, 1.36, RY, 40).reverse().slice(1, -1), [-AW, RY]], -0.012, kar(c0, 0.5)); CP(Mi, [[-RW, 3.46], [-NW, 3.46], [-NW, 3.83], ...kv.slice(1, -1), [NW, 3.83], [NW, 3.46], [RW, 3.46], ...sivriN(RW, RH, RY, 40).reverse()], -0.02, 1.04); yanlar("kyDuz", Mi, kv, -0.02, -0.1, kar(c0, 0.7)); profil(Y("Duz"), Mi, kv.slice().reverse(), [[-0.028, -0.018, 0.7], [-0.024, 0.004], [-0.004, 0.004, 1.05], [0, -0.02, 0.6]], c0);
    K.kavsara(Mi, MK, [4, 5, 4, 1, 1], ND, kar(OY[1], 1.1), { yel: [2] }); const nk = K.nis(Mi, { w: NW, a: 0.02, h1: 3.83, der: ND, kapi: { w: KW, f: KU } }, (z) => kar(sec(OY, z), 0.882 + z() * 0.077)), F = nk.F;
    // Niş duvarları: yüzleri kendi ölçüsünde gören eksenler
    const yan = (e) => (u, h, q = 0) => Mi(e * (NW - q), h, ND / 2 + e * u), yw = -ND / 2; for (const [G, w] of [[F, NW], [yan(1), yw], [yan(-1), yw]]) { CP(G, [[-w, 3.48], [w, 3.48], [w, 3.83], [-w, 3.83]], 0.015); K.serit(G, [[-w, 3.06], [w, 3.06]], 0.39, 0.012, "sik", oc()); for (const h of [3.045, 3.45, 3.475]) kutu("kyDuz", G, 0, h, 2 * w, 0.02, 0, 0.03, kar(c0, 0.95)); }
    // Kapı üstü: yay, ışınsal dört oyuk, göbek ve köşe üçgenleri
    { const R = 1.0, cy = 1.99, yay = Array.from({ length: 21 }, (_, i) => { const a = Math.PI / 2 + ((i - 10) / 10) * 0.76; return [R * Math.cos(a), cy + R * Math.sin(a)]; }), alt = Array.from({ length: 19 }, (_, i) => { const u = -0.5 + i / 18; return [u, cy - 0.02 + 0.37 * Math.sqrt(Math.max(0, 1 - (u / 0.5) ** 2))]; });
      const oyuk = [-0.6, -0.19, 0.19, 0.6].map((a) => { const L = []; for (const s of [1, -1]) for (let i = 0; i <= 24; i++) { const q = s > 0 ? i / 24 : 1 - i / 24, w = s * (0.062 + 0.02 * Math.abs(Math.sin(q * Math.PI * 4.5))) * Math.min(1, Math.sin(Math.PI * Math.min(0.985, Math.max(0.015, q))) * 1.7), l = 0.51 + q * 0.42; L.push([l * Math.sin(a) + w * Math.cos(a), cy + l * Math.cos(a) - w * Math.sin(a)]); } return L; });
      pano("kyTas", F, [[-0.69, cy - 0.02], ...alt, [0.69, cy - 0.02], ...yay], 0.05, kar(renk("#a48f7e"), 1), undefined, oyuk); for (const q of oyuk) { yanlar("kyDuz", F, [...q, q[0]], 0.05, 0.005, kar(c0, 0.5)); pano("kyDuz", F, q, 0.006, kar(c0, 0.42)); profil(Y("Duz"), F, [...q, q[0]], [[-0.012, 0.051, 0.7], [-0.008, 0.058, 1.05], [0, 0.05, 0.8]], c0); } profil(Y("Duz"), F, yay, [[-0.02, 0.05, 0.7], [-0.015, 0.075], [0.015, 0.075, 1.05], [0.02, 0.0, 0.6]], c0);
      K.serit(F, [[-0.46, 2.0], ...Array.from({ length: 17 }, (_, i) => { const a = Math.PI - (i * Math.PI) / 16; return [0.46 * Math.cos(a), cy + 0.02 + 0.33 * Math.sin(a)]; }), [0.46, 2.0]], 0.1, 0.054, "rumi", oc(1));
      for (let i = 0; i < 13; i++) { const a = Math.PI * ((i + 0.5) / 13), x = KW * Math.cos(a), y = KY + 0.3 * Math.sin(a); S.torna("kyDuz", F(x, 0, -0.02).slice(0, 2), [[0.002, g + y - 0.045], [0.036, g + y - 0.02], [0.044, g + y + 0.02], [0.02, g + y + 0.06]], 8, oc(0.85)); }
      for (const e of [-1, 1]) { K.parcaPano(F, [[e * 0.69, 3.04], [e * 0.24, 3.04], [e * 0.5, 2.9], [e * 0.69, 2.76]], 0.09, "dal", oc(1), [-0.69, 0.69, 2.4, 3.1]); S.torna("kyDuz", F(e * 0.62, 0, 0.12).slice(0, 2), [[0.002, g + 2.72], [0.05, g + 2.75], [0.07, g + 2.81], [0.05, g + 2.87], [0.002, g + 2.9]], 10, oc(0.8)); } S.torna("kyDuz", F(0, 0, 0.07).slice(0, 2), [[0.002, g + 2.93], [0.05, g + 2.945], [0.065, g + 2.99], [0.05, g + 3.035], [0.002, g + 3.05]], 10, oc(0.85)); for (const e of [-1, 1]) kutu("kyTas", F, e * 0.49, 1.76, 0.14, 0.22, -0.05, 0.05, oc(0.95)); }
    for (const e of [-1, 1]) { K.serit(F, e > 0 ? [[NW, 0.5], [NW, 1.75]] : [[-KW, 0.5], [-KW, 1.75]], NW - KW, 0.012, "rumi", oc(0.92)); }
    // Yan nişçikler ve geçme panolar
    for (const e of [-1, 1]) { const G = yan(e), nm = [[2.18, 0.11], [2.28, 0.09], [2.38, 0.05], [2.48, 0]], q = kavsaraN(nm, 40); K.serit(G, [[0.13, 0.55], [0.13, 1.95]], 0.26, 0.012, "altili", oc()); pano("kyTas", G, [[-0.17, 2.0], [0.17, 2.0], [0.17, 2.62], [-0.17, 2.62]], 0.045, oc(), undefined, [[[-0.11, 2.03], [0.11, 2.03], ...q.slice().reverse()]]); K.kavsara(G, nm, [3, 2, 1], -0.0, oc(1.05), { yer: [0.0, 0.01, 0.02, 0.03] }); profil(Y("Duz"), G, [[0.11, 2.03], ...q.slice().reverse(), [-0.11, 2.03]], [[-0.02, 0.046, 0.7], [-0.014, 0.06], [0, 0.046, 0.8]], c0); for (const u of [-0.11, 0.09]) S.torna("kyDuz", G(u, 0, 0.05).slice(0, 2), [[0.002, g + 2.74], [0.05, g + 2.77], [0.065, g + 2.83], [0.05, g + 2.89], [0.002, g + 2.92]], 10, oc(0.85)); }
    // Direkler: altta sütunce, ortada kıvrık dal, üstte mukarnas başlık
    for (const e of [-1, 1]) { const x = e * 0.88; K.serit(Mi, [[x + 0.16, 2.2], [x + 0.16, 2.9]], 0.32, 0.03, "sik", oc(1.03)); kutu("kyTas", Mi, x, 2.19, 0.32, 0.72, -0.05, 0.028, oc(0.9)); if (e < 0) K.sutunce(Mi, x, 0.03, 0.062, 0.3, 2.2, oc(1.05)); else { K.serit(Mi, [[x + 0.07, 0.5], [x + 0.07, 1.95]], 0.14, 0.085, "sik", oc()); kutu("kyDuz", Mi, x, 0.3, 0.14, 1.65, -0.02, 0.083, oc(0.9)); K.baslik(Mi, x, 0.2, 1.95, 2.2, 0.05, 0.11, oc(1.02), 2); } K.serit(Mi, [[e * 1.09 + 0.045, 0.5], [e * 1.09 + 0.045, 2.9]], 0.09, 0.012, "sik", oc()); K.baslik(Mi, e * 0.92, 0.45, 2.9, 3.5, 0.03, 0.24, oc(1.03), 4); }
    // Kitabe ve gülçeler
    kutu("kyDuz", Mi, 0, 6.02, 1.04, 0.68, -0.02, 0.028, renk("#cfc7b8")); pano("kyKitabe", Mi, [[-0.51, 6.03], [0.51, 6.03], [0.51, 6.69], [-0.51, 6.69]], 0.032, renk("#d6cec0"), (u, h) => [(u + 0.51) / 1.02, (h - 6.03) / 0.66]);
    for (const e of [-1, 1]) { const x = e * 0.82, q0 = 0.232, n = 36, f = (i, j) => { const a = (i * PI2) / n, k = j / 5, dis = e > 0 && a > 0.5 && a < 2.7 ? 1 - 0.13 * (j > 3) * Math.max(0, Math.sin(a * 11)) : 1, w = q0 * Math.max(0.01, Math.min(1, j / 4)) * (1 + 0.02 * Math.sin(a * 3 + e) + 0.012 * Math.sin(a * 7)) * dis; return Mi(x + w * Math.cos(a), 6.3 + w * Math.sin(a), j === 5 ? 0 : 0.06); }; kutu("kyTas", Mi, x, 6.02, 0.5, 0.68, -0.05, 0.004, oc(0.98)); ag(Y("Duz"), f, n, 5, (i, j) => kar(OY[1], j > 4 ? 0.6 : 0.92)); }
    // Ahşap kapı, basamaklar, tabela
    const ka = renk("#b35f22"), Z = -0.16; pano("kyAhsap", F, [[-KW, ES], [KW, ES], ...Array.from({ length: 13 }, (_, i) => { const u = KW * (1 - i / 6); return [u, KU(u)]; })], Z, ka); for (let i = 0; i < 3; i++) for (let j = 0; j < 5; j++) { const x = (i - 1) * 0.272, y = ES + 0.06 + j * 0.325; kutu("kyAhsap", F, x, y, 0.215, 0.27, Z, Z + 0.012, kar(ka, 0.78)); kutu("kyAhsap", F, x, y + 0.035, 0.145, 0.2, Z, Z + 0.03, kar(ka, 1.1)); } kutu("kyDemir", F, -0.36, 1.2, 0.04, 0.17, Z, Z + 0.05, renk("#4a4640"));
    kutu("kyDuz", F, 0, 0, 2 * NW - 0.01, ES, -0.3, 0.12, kar(ACIK[1], 0.92)); kutu("kyTas", Mi, 0, -0.4, 1.7, 0.7, ND + 0.1, 0.14, kar(ACIK[4], 0.95)); kutu("kyTas", Mi, 0, -0.4, 2.0, 0.55, 0.14, 0.5, kar(ACIK[0], 0.95));
    K.levha("kySari", M, -2.55, 2.35, 0.52, 0.52, 0.03, renk("#8a7a10"));
  }
  /* ================= Pencereler ================= */
  const cr = renk("#3b3d3d"), demirli = (M, w, a, b, c, ust) => K.pencere(M, 0, w, a, b, c, { cr, a: 0.125, b: 0.15, dem: -0.09, der: -0.4, ust });
  const sove = (M, w, a, b, en) => { for (const e of [-1, 1]) kutu("kyTas", M, e * (w + en / 2), a, en, b - a, -0.1, 0.02, kar(sec(ACIK), 1.04)); };
  // Taç yapraklı batı penceresi
  function bati(M) {
    K.levha("kySilik", M, 4.45, 5.05, 1.06, 0.35, 0.03, renk("#8a7a10"));
    const c = ACIK[1], w = 0.425; demirli(M, w, 0.4, 1.6, c); sove(M, w, 0.4, 1.6, 0.24); sove(M, w, 1.95, 3.12, 0.24); demirli(M, w, 1.95, 3.05, c); kutu("kyTas", M, 0, 1.6, 1.34, 0.35, -0.1, 0.018, OY[1]); K.serit(M, [[-0.66, 1.62], [0.66, 1.62]], 0.31, 0.024, "yildiz", oc(0.95)); kutu("kyTas", M, 0, 3.05, 0.86, 0.45, -0.25, -0.1, OY[2]);
    for (const e of [-1, 1]) { kutu("kyTas", M, e * 0.55, 3.1, 0.26, 0.38, -0.05, 0.05, oc(1)); K.baslik(M, e * 0.45, 0.16, 2.93, 3.12, 0.0, 0.09, oc(), 1); }
    const Q = (q, a) => [q * Math.cos(a), 3.48 + q * Math.sin(a)], y = (q, n = 24) => Array.from({ length: n + 1 }, (_, i) => Q(q, (i * Math.PI) / n)); K.parcaPano(M, [...y(0.43)], -0.09, "dal", oc(1.05), [-0.43, 0.43, 3.4, 3.92]); yanlar("kyDuz", M, y(0.43), 0.055, -0.09, kar(OY[1], 0.7)); pano("kyDuz", M, [...y(0.92, 30), ...y(0.43, 24).reverse()], 0.012, kar(OY[1], 0.72));
    const n = 7; for (let i = 0; i < n; i++) { const a0 = ((i + 0.5) * Math.PI) / n, L = (k) => Array.from({ length: 17 }, (_, j) => { const s = -1 + j / 8, v = Math.sqrt(Math.max(0, 1 - s * s)); return Q(0.45 + v * 0.42 * k + (1 - k) * 0.03, a0 + s * 0.215 * k); }); for (const [k, d] of [[1, 0.05], [0.72, 0.065], [0.44, 0.05]]) profil(Y("Duz"), M, L(k), [[-0.03, 0.012, 0.6], [-0.022, d, 1], [0.012, d + 0.012, 1.1], [0.025, 0.014, 0.6]], oc(1.02)); pano("kyDuz", M, L(0.4), 0.02, kar(OY[0], 0.5)); }
    cerceve(M, 1.42, 4.75, 3, "sik");
  }
  // Kademeli çerçeveli, sivri kemerli doğu penceresi
  function dogu(M) {
    const c = ACIK[0], w = 0.42, f = sivriF(w, 0.45, 3.02); demirli(M, w, 0.42, 1.55, c); sove(M, w, 0.42, 1.55, 0.24); sove(M, w, 1.95, 3.1, 0.24); demirli(M, w, 1.95, 3.5, c, f); pano("kyTas", M, [[-w, 3.02], ...sivriN(w, 0.45, 3.02, 24), [w, 3.02], [w, 3.52], [-w, 3.52]].slice(1), 0.0, kar(ACIK[2], 1)); kutu("kyTas", M, 0, 1.55, 1.34, 0.4, -0.1, 0.018, kar(ACIK[3], 0.98)); profil(Y("Duz"), M, kemerYolu(0.56, 0.62, 3.02, 2.9, 26), [[-0.05, 0.002, 0.6], [-0.04, 0.04], [0.02, 0.05, 1.08], [0.04, 0.002, 0.6]], c); cerceve(M, 1.3, 4.6, 4);
  }
  // Yuvarlak kemerli, konsollu yüksek kuzey penceresi
  function kuzey(M) {
    const c = ACIK[2], w = 0.45, R = Array.from({ length: 25 }, (_, i) => [w * Math.cos((i * Math.PI) / 24), 3.85 + w * Math.sin((i * Math.PI) / 24)]); demirli(M, w, 0.42, 1.6, c); sove(M, w, 0.42, 1.6, 0.26); demirli(M, w, 2.0, 3.45, c); sove(M, w, 2.0, 3.85, 0.26); kutu("kyTas", M, 0, 1.6, 1.42, 0.4, -0.1, 0.018, kar(ACIK[3], 0.98)); kutu("kyTas", M, 0, 3.45, 0.9, 0.4, -0.25, -0.12, ACIK[4]);
    pano("kyTas", M, R, -0.13, kar(OY[1], 0.72)); yanlar("kyDuz", M, R, 0.01, -0.13, kar(c, 0.6)); pano("kyTas", M, [[w, 3.85], [w + 0.02, 3.85], [w + 0.02, 4.33], [-w - 0.02, 4.33], [-w - 0.02, 3.85], ...R.slice().reverse()], 0.004, kar(c, 1)); profil(Y("Duz"), M, [[w + 0.12, 3.85], ...R.map(([x, y]) => [x * 1.27, 3.85 + (y - 3.85) * 1.27]), [-w - 0.12, 3.85]], [[-0.06, 0.002, 0.6], [-0.05, 0.05], [0.03, 0.06, 1.08], [0.05, 0.002, 0.6]], c); for (const e of [-1, 1]) K.baslik(M, e * 0.57, 0.24, 3.62, 3.85, 0.02, 0.15, kar(c, 1), 2); cerceve(M, 1.2, 5.7, 3);
  }
  function cerceve(M, w, y1, n, ad) { for (let i = 0; i < n; i++) profil(Y("Duz"), M, cerceveYolu(w - i * 0.11, 0.48, y1 - i * 0.11), [[-0.03, 0.002, 0.55], [-0.02, 0.05 - i * 0.008], [0.025, 0.058 - i * 0.008, 1.08], [0.045, 0.002, 0.6]], kar(OY[i % 4], 0.98)); if (ad) for (const [a, b] of [[0.5, 1.5], [1.9, 2.6]]) K.serit(M, [[w - n * 0.11 + 0.03, a], [w - n * 0.11 + 0.03, b]], 0.13, 0.012, ad, oc(0.95)); }
  function cevre() {
    // Taş bordür üstünde mızrak uçlu siyah parmaklık; güneyde giriş açıklığı
    const bz = renk("#a39d93"), dm = renk("#1f2122"), TS = T_(["#938c82", "#89827a", "#9c958a"]), L = [[P(-0.9, F0), P(-FX, F0), P(-FX, -F1), P(FX, -F1), P(FX, F0), P(0.9, F0)]]; for (const y of L) { K.duvarcik(y, 0.28, 0.34, (z) => sec(TS, z), bz); K.cit(y, 1.0, dm, { taban: 0.35, ara: 0.15, y0: 0.02, direk: 2.4 }); }
    K.otlar(Array.from({ length: cep ? 30 : 110 }, () => { const k = (r() * 4) | 0, M = kenar(p[k], p[(k + 1) % 4]); let u = (r() * 2 - 1) * M.w; if (!k && Math.abs(u) < 1.3) u = 3; const q = M(u, 0, 0.12 + r() * 0.1); return [q[0], q[1]]; }), YESIL, 0.13);
    K.bank(P(FX + 3.4, 2.5), K.t0.map((v, i) => K.n0[i] * 1), renk("#7d5b3f"));
  }
  return cevre30(S, o, "sah-kutlug-hatun-kumbeti");
}
