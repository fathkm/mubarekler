// EMİR ALİ (PİŞREV ALİ) TÜRBESİ, Kayseri, 751/1350-51: külahsız, düz damlı, iki katlı kesme taş yapı. Kuzeyde iki kollu konsol merdiven, mukarnaslı kapı; içeride tonozlu mescit katı.
// Dayanak: Commons'taki beş dış ve iç fotoğraf (Dosseman CC BY-SA 4.0; 1993 kareleri CC BY 4.0). Plan ölçüsü 8,60 x 7,40 m (Akok); yer ve yön harita sınırından, düşey ölçüler fotoğraf oranından.
// Mermer kitabenin satırları fotoğraftan okunamadı, yerine bezeme kondu. Duvardaki sprey boya yazılar yapılmadı.
import { kur, malzeme, beyazLevha, icCanli, seyrelt, kavsaraF, kavsaraN, sivriF, sivriN, kemerYolu, cerceveYolu, lekeTon, T_, kar, sirala, yum, renk, B, YESIL, ag, profil, cubuk, THREE } from "./kayseri-kumbet-ortak.js";
import { tuval } from "./dokular.js";
import { sokakK, agacKoy } from "./cevre-k.js";

const YENI = T_(["#bab5b0", "#afaba7", "#c4c0b9", "#a7a29f", "#bdb9b4", "#b3afaa"]), ESKI = T_(["#a2968f", "#958a83", "#ab9e95", "#9f8f8a", "#a4988e"]), KOYU = T_(["#847978", "#776d6c", "#908481", "#807372"]), SIL = T_(["#a0988f", "#938b83", "#aca39a"]), IC = T_(["#dad7cf", "#c7c5bc", "#e0ddd3", "#bcbcb7"]);
const W = 3.7, D = 4.3, H0 = 2.02, H1 = 7.36, TEP = 7.74, ES = 2.26, MK = [[4.55, 0.62], [4.72, 0.605], [4.9, 0.54], [5.08, 0.46], [5.26, 0.375], [5.45, 0.28], [5.66, 0.17], [6.2, 0]], NIS = { w: 0.62, a: ES, h1: 4.55, der: -0.72 }, MH = [[3.98, 0.37], [4.12, 0.29], [4.24, 0.17], [4.34, 0.06], [4.46, 0]], KW = 0.45, KU = sivriFdaire(KW, 4.1, 0.24);
function sivriFdaire(w, y, h) { return (u) => y + h * Math.sqrt(Math.max(0, 1 - (u / w) ** 2)); }
const ICW = 2.7, ICD = [-3.15, 3.2], TZ = 4.35, TH = 2.35; // iç oda: yarı en, derinlik aralığı, tonoz başlangıcı ve yüksekliği
// İç fotoğraftaki lacivert zeminli, kırmızı bordürlü halı
const hali = () => { const [c, x] = tuval(1024, 768); x.fillStyle = "#1d2440"; x.fillRect(0, 0, 1024, 768); const cer = (e, k, r) => { x.strokeStyle = r; x.lineWidth = k; x.strokeRect(e, e, 1024 - 2 * e, 768 - 2 * e); }; cer(14, 28, "#c9b998"); cer(64, 74, "#7b2329"); cer(108, 12, "#c9b998"); const gl = (a, b, q, L) => { for (let i = 0; i < 8; i++) { const t = (i * Math.PI) / 4; x.fillStyle = L[i % 2]; x.beginPath(); x.ellipse(a + Math.cos(t) * q * 0.6, b + Math.sin(t) * q * 0.6, q * 0.5, q * 0.24, t, 0, 7); x.fill(); } x.fillStyle = L[2]; x.beginPath(); x.arc(a, b, q * 0.28, 0, 7); x.fill(); };
  for (let i = 0; i < 22; i++) for (const y of [64, 704]) gl(64 + i * 42.7, y, 17, ["#c9b998", "#3f5a7c", "#1d2440"]); for (let i = 1; i < 15; i++) for (const X of [64, 960]) gl(X, 64 + i * 42.7, 17, ["#c9b998", "#3f5a7c", "#1d2440"]); for (let j = 0; j < 9; j++) for (let i = 0; i < 14; i++) gl(150 + i * 56 + (j % 2) * 28, 156 + j * 57, 19 + ((i * 7 + j * 3) % 3) * 4, [["#b9a884", "#8c3a3c", "#e0d3b4"], ["#5d7da0", "#c9b998", "#8c3a3c"], ["#a5535a", "#d8c9a6", "#2f4a6e"]][(i + 2 * j) % 3]); x.strokeStyle = "rgba(184,168,132,.55)"; x.lineWidth = 4; for (let j = 0; j < 9; j++) { x.beginPath(); for (let i = 0; i <= 90; i++) x.lineTo(140 + i * 8.3, 156 + j * 57 + Math.sin(i * 0.45 + j) * 18); x.stroke(); } return c; };

export function emirAli(S) {
  const C = [0.1, -4.25], A = -12, g = S.ham(...C) + 0.03, K = kur(S, { C, A, g, tohum: 1351, derz: renk("#8d8479"), tas: YENI }), { Y, sec, P, r, kenar, orgu, silme, kutu, yanlar, pano, cep, W: N, ic } = K, p = K.kare(W, D), m = (n = 1) => kar(sec(SIL), n);
  const mal = () => malzeme(S.cep, "ea", { kyLevha: () => beyazLevha("EMİR ALİ PİŞREV TÜRBESİ", "EMİR ALİ PİŞREV TOMB"), icKyHali: hali }, true);
  const serbest = (X, Z) => { const [u, d] = ic(X, Z); if (Math.abs(u) < ICW - 0.35 && d > ICD[0] + 0.35 && d < ICD[1] - 0.2) return true; if (Math.abs(u) < 0.3 && d > 3 && d < 5.4) return true; if (Math.abs(u) < 0.8 && d > 4.4 && d < 5.4) return true; if (Math.abs(u) < W + 0.35 && Math.abs(d) < D + 0.35) return false; return Math.abs(u) < 2.3 && d > 4 && d < 5.7 ? false : undefined; };
  const o = {
    merkez: C, yari: 5.6, on: K.n0, serbest, ic, P, T: P, icKat: g + ES, icMerkez: C, tepe: TEP, vakit: "ogle", dolu: [p, [P(-2.2, 5.6), P(2.2, 5.6), P(2.2, 4.2), P(-2.2, 4.2)]], engeller: [], yer: (x, y, h) => g + (h - g) * yum(16, 46, Math.hypot(x - C[0], y - C[1])),
    sil: (b) => Math.hypot(b.m[0] - C[0], b.m[1] - C[1]) < 6, alan: [["toprak", [P(-22, 24), P(20, 24), P(20, -16), P(-22, -16)]], ["cim", [P(-22, 24), P(20, 24), P(20, -16), P(-22, -16)]], ["kaldirimZ", K.kare(W + 1.9, D + 2.5)], ["kaldirimZ", [P(-3, 6.6), P(-1, 6.6), P(-7.5, 21), P(-9.8, 21)]]],
    agac: [],
    bakis: { u: K.n0.map((v, i) => v * Math.cos(0.42) + K.t0[i] * Math.sin(0.42)), e: 0.07, d: 17.5 }, yuru: [...P(-3, 15), ...P(0, 4)], icMalzeme: mal,
    icCanli: (k, sahne) => icCanli(o, S, k, sahne, mal, { icinde: (u, d) => Math.abs(u) < ICW && d > ICD[0] && d < 3.7 && (d < ICD[1] || Math.abs(u) < 0.45), isik: [[1.9, 0.6, 3.4], [-0.8, -2, 0.2]], dolgu: [["#f8f2e8", 0, 0.4, 2.8, 3.4, 10], ["#fff1da", 0, -2, 1.5, 1, 4], ["#f4eee4", 0, 1.8, 3.6, 1.5, 7]] })
  };
  seyrelt(S, o, 13);
  o.ziyaret = () => [
    { yol: [N(-9, 12, 1.75), N(-6, 9.6, 1.72)], bak: N(0, 0, 3.8), ad: "Emir Ali Türbesi", yazi: "Kitabesine göre 751 (1350-51) yılında yapılmıştır. Kayseri'nin külahlı kümbetlerinden farklıdır: dikdörtgen planlı, düz damlı ve iki katlıdır. Halk arasında Pişrev Ali Türbesi de denir." },
    { yol: [N(-3.2, 9.4, 1.7), N(-1.6, 8.4, 1.68)], bak: N(0, 4.6, 1.6), ad: "İki kollu merdiven", yazi: "Üst kata iki yandan çıkan dar taş basamaklarla varılır. Ortadaki küçük kapı alttaki mezar odasına açılır. O oda sivri beşik tonozludur." },
    { yol: [N(0.5, 8.6, 1.7), N(0.2, 7.9, 1.72)], bak: N(0, 4, 5.1), ad: "Mukarnaslı kapı", yazi: "Kapının üstünü mukarnas dolgulu sivri bir niş taçlar. Kemerin üstündeki mermer levha kitabedir. Satırlarını fotoğraftan okuyamadığımız için modelde yerine bezeme koyduk." },
    { yol: [N(7.4, 7.6, 1.75), N(8, 5.4, 1.75)], bak: N(3.7, 0, 3.6), ad: "Eski ve yeni taşlar", yazi: "1950'lerde yapının büyük bölümü yıkıktı, yalnız kuzey ve doğu duvarları ayaktaydı. Koyu ve aşınmış taşlar eski örgüyü, açık renkliler onarımı gösterir. Yukarıdaki taş oluklar damın suyunu dışarı atar." },
    { yol: [N(3.6, 6.6, 1.7), N(2.7, 5.1, 1.7), N(0, 5, 3.7), N(0, 3, 3.9), N(0.1, 1.9, 3.9)], bak: N(0, -3.1, 3.6), ad: "Mescit katı", yazi: "Üst katı sivri beşik tonoz örter. Güney duvarındaki yeşile boyalı mihrap, Emir Şahap Türbesi'ndeki örneğe bakılarak onarımda yapılmıştır. Halılar iç fotoğraftaki gibi serildi." },
    { yol: [N(-0.8, 0.6, 3.8), N(-1, 0, 3.8)], bak: N(2.7, -0.6, 3.9), ad: "Emir Ali", yazi: "Kayseri envanterine göre burada yatanlardan biri, 750 yılı Ramazan'ında (1349) vefat eden Ömer oğlu Emir Ali'dir. Kaynak içeride iki sanduka bulunduğunu yazar. Fotoğrafta görünmedikleri için yerleri uydurulmadı. Ruhuna Fâtiha." }
  ];
  o.insan = () => [[...P(-5.4, 5.2), S.h(...P(-5.4, 5.2)), P(0, 4), "dua", "amca"], [...P(5, 7), S.h(...P(5, 7)), P(0, 4), "bagli", "hanim"]];
  o.yap = () => { duvarlar(); kapi(); merdiven(); cati(); icOda(); cevre(); };

  // Fotoğrafta köşelerde ve üstte açık renk yeni taş, ortada ve altta koyu eski taş var; sınırı basamaklıdır
  const tasR = (k) => (z, u, h) => { const w = k % 2 ? D : W, x = Math.abs(u) / w, sinir = k === 0 ? 0.72 - 0.3 * yum(3.4, 6.2, h) : k === 3 ? 0.6 : 0.3, eski = h < 6 && x + (z() - 0.5) * 0.2 < sinir, taban = h < ES; return taban ? sec(z() < 0.93 && x < (k % 2 ? 0.35 + 0.2 * (2.2 - h) : 0.82) ? KOYU : YENI, z) : sec(eski ? (h < 3 ? KOYU : ESKI) : YENI, z); };
  function duvarlar() {
    for (let k = 0; k < 4; k++) { const M = kenar(p[k], p[(k + 1) % 4]), w = M.w, f = tasR(k), t = lekeTon(k * 2.1, 0.07), c = (z, u, h) => kar(f(z, u, h), (0.922 + z() * 0.115) * t(u, h)), F0 = (u, h, d = 0) => M(u, h, d + 0.05);
      orgu(F0, [-0.6, 0.04, 0.42, 0.82, 1.22, 1.62, H0], [-w - 0.05, w + 0.05], c, { en: [0.6, 1.2], delik: k ? [] : [{ u0: -0.38, u1: 0.38, alt: -9, ust: () => 0.82 }] });
      const pen = k % 2 ? [{ u0: -0.34, u1: 0.34, alt: 2.95, ust: () => 4.0 }] : [], ust = [ES + 0.02, ...sirala(ES + 0.02, H1 + 0.04, 0.365).slice(1)];
      orgu(M, ust, [-w, w], c, { en: [0.5, 1.05], delik: k ? pen : [{ u0: -0.8, u1: 0.8, alt: -9, ust: sivriF(0.8, 0.9, 5.42) }] });
      K.eskime(M, [-w, w], { ust: H1 + 0.02, boy: 1.1, bosU: k ? null : [-0.82, 0.82] }); K.eskime(M, [-w, w], { alt: ES + 0.02, boy2: 0.5, bosA: k ? null : [-0.82, 0.82] }); K.eskime(F0, [-w - 0.05, w + 0.05], { alt: 0, boy2: 0.7, ust: H0, boy: 0.4, bosA: k ? null : [-2.2, 2.2], bosU: k ? null : [-1.2, 1.2] });
      if (k % 2) { K.pencere(M, 0, 0.34, 2.95, 4.0, YENI[2], { der: -0.32, dem: -0.12, cr: renk("#3a3f3c") }); profil(Y("Duz"), M, [[0.34, 2.95], [0.34, 4], [-0.34, 4], [-0.34, 2.95], [0.34, 2.95]], [[0, 0.002, 0.8], [0, 0.03], [-0.1, 0.03, 1.05], [-0.1, 0.002, 0.7]], m(1.1)); for (const u of k === 1 ? [-2.3, 1.7] : [-1.7, 2.3]) { for (const [d0, d1, h0, b] of [[0, 0.5, 6.62, 0.34], [0.5, 0.78, 6.74, 0.22]]) kutu("kyTas", M, u, h0, 0.34, b, d0, d1, m(0.9)); kutu("kyKara", M, u, 6.965, 0.14, 0.005, 0.1, 0.785); } } }
    // Kat silmesi: iki kaval arasında oluk; kapı önünde kesik
    silme(p, g, [[0.05, H0 - 0.01], [0.13, H0 + 0.015, 1.05], [0.155, H0 + 0.06, 1.1], [0.13, H0 + 0.1, 0.9], [0.075, H0 + 0.115, 0.6], [0.075, H0 + 0.15, 0.7], [0.11, H0 + 0.165, 1.05], [0.12, H0 + 0.2, 1.1], [0.08, H0 + 0.23, 0.95], [-0.02, ES + 0.02, 0.8]], (z) => kar(sec([...SIL, ...KOYU], z), 1.002 + z() * 0.096), { bos: (j) => (j ? null : [-0.62, 0.62]), blok: 0.95 });
  }
  function cati() {
    silme(p, g, [[0, H1 - 0.02, 0.7], [0.05, H1, 0.95], [0.06, H1 + 0.12, 1], [0.1, H1 + 0.135, 0.7], [0.17, H1 + 0.2, 0.75], [0.18, TEP, 0.62], [-0.1, TEP + 0.012, 0.8]], (z) => kar(sec(SIL, z), 0.912 + z() * 0.096), { blok: 1.3 });
    Y("Duz").duz(K.kare(W - 0.05, D - 0.05), null, g + TEP - 0.03, renk("#7f776d")); K.otlar(Array.from({ length: cep ? 10 : 26 }, () => { const q = P((r() * 2 - 1) * 3.4, (r() < 0.5 ? -1 : 1) * (3.6 + r() * 0.5)); return [...q, g + TEP - 0.02]; }), YESIL, 0.2);
  }
  // Kapı nişi: geçidin iç yüzleri boşluğa bakar, böylece kapıdan gerçekten geçilir
  function nisAcik(M, c) {
    const { w, a, h1, der } = NIS, H = sirala(a, h1 + 0.02, 0.34), F = (u, h, d = 0) => M(u, h, d + der); for (const e of [-1, 1]) orgu((u, h, d = 0) => M(e * (w - d), h, -u), H, [0, -der], (z) => kar(c(z), 0.92), { en: [0.35, 0.7], dd: 0.009, kal: null }); orgu(F, H, [-w, w], (z) => kar(c(z), 0.95), { en: [0.3, 0.75], dd: 0.009, kal: null, delik: [{ u0: -KW, u1: KW, alt: -9, ust: KU }] });
    Y("Duz").dort(M(-w, a, 0.02), M(w, a, 0.02), M(w, a, der - 0.4), M(-w, a, der - 0.4), [0, 0, 0.3, 0, 0.3, 0.2, 0, 0.2], c(r)); yanlar("kyDuz", F, [[-KW, a], ...Array.from({ length: 15 }, (_, i) => { const u = -KW + (2 * KW * i) / 14; return [u, KU(u)]; }), [KW, a]].reverse(), 0, -0.32, kar(c(r), 0.75)); return { F };
  }
  function kapi() {
    const M = kenar(p[0], p[1]), c = (z = r) => kar(sec(ESKI, z), 1.096 + z() * 0.067), c0 = renk("#a0968d");
    // Alınlık: kemer ile kavsara arasındaki düz taş
    const kv = kavsaraN(MK), dis = sivriN(0.8, 0.9, 5.42, 40); pano("kyTas", M, [[-0.8, ES], [-0.62, ES], ...kv, [0.62, ES], [0.8, ES], ...dis.reverse()], -0.03, c0); yanlar("kyDuz", M, sivriN(0.8, 0.9, 5.42, 40), 0.002, -0.04, kar(c0, 0.6)); yanlar("kyDuz", M, kv, -0.03, -0.12, kar(c0, 0.7));
    for (const e of [-1, 1]) for (let i = 0; i < 6; i++) kutu("kyKara", M, e * 0.71, ES + 0.36 * (i + 1), 0.18, 0.006, -0.034, -0.026, kar(B, 0.5));
    profil(Y("Duz"), M, kemerYolu(0.8, 0.9, 5.42, 4.86, 40), [[0.15, 0.003, 0.85], [0.13, 0.018, 1], [0.075, 0.022, 1.03], [0.06, 0.008, 0.8], [0.045, 0.02, 1], [0, 0.014, 0.95], [-0.012, -0.03, 0.75]].reverse(), c0);
    K.serit(M, kemerYolu(0.8, 0.9, 5.42, 4.86, 40), 0.1, -0.022, "sik", kar(c0, 1));
    K.kavsara(M, MK, [9, 8, 7, 6, 5, 3, 1], NIS.der, kar(ESKI[2], 1.42), { bol: cep ? [5, 4] : [8, 5], ek: 0.04 }); const nk = nisAcik(M, (z) => kar(sec(YENI, z), 0.936 + z() * 0.067));
    for (const e of [-1, 1]) { K.sutunce(M, e * 0.7, 0.0, 0.065, ES + 0.02, 4.46, c0, 12); K.baslik(M, e * 0.72, 0.3, 4.44, 4.86, 0.02, 0.15, c0, 2); }
    // Kademeli dikdörtgen çerçeve
    for (const [w, y, d] of [[0.98, 7.0, 0.01], [1.27, 7.28, 0.012]]) profil(Y("Duz"), M, cerceveYolu(w, ES + 0.02, y), [[0.035, 0.002, 0.45], [0.022, d + 0.022, 0.8], [0.0, d + 0.022, 0.92], [-0.008, d - 0.004, 0.5], [-0.018, d + 0.014, 0.88], [-0.04, d + 0.014, 0.9], [-0.055, 0.002, 0.45]], kar(c0, 0.86));
    // Mermer kitabe ve beyaz tanıtım levhası
    kutu("kyDuz", M, 0, 6.5, 0.7, 0.44, -0.02, 0.012, renk("#cfccc6")); K.parcaPano(M, [[-0.33, 6.52], [0.33, 6.52], [0.33, 6.88], [0.27, 6.92], [-0.24, 6.92], [-0.33, 6.82]], 0.016, "kitabe", renk("#e2dfd9"), [-0.33, 0.33, 6.52, 6.92]);
    K.levha("kyLevha", nk.F, 0, 4.345, 0.46, 0.3, 0.03);
    // Ahşap kanat, içeri açık
    const F = nk.F, ka = renk("#7c3a22"), q = 0.3;  { const Kn = (u, h, d = 0) => F(KW - 0.05 + d, h, -q - (KW - 0.02 + u)), L = [[-KW + 0.03, ES + 0.02], [KW - 0.03, ES + 0.02], [KW - 0.03, 4.12], ...Array.from({ length: 9 }, (_, i) => { const u = (KW - 0.03) * (1 - i / 4); return [u, KU(u) - 0.03]; }), [-KW + 0.03, 4.12]]; pano("kyAhsap", Kn, L, 0, ka); pano("kyAhsap", Kn, L, 0.04, ka); for (let i = 1; i < 6; i++) kutu("kyKara", Kn, -KW + (i * KW) / 3, ES + 0.05, 0.007, 1.6, -0.003, 0.043); kutu("kyDemir", Kn, 0.24, 3.05, 0.035, 0.16, -0.012, 0.052, renk("#c8c8c4")); }
    kutu("kyDuz", M, 0, H0 + 0.02, 1.24, ES - H0 - 0.02, -0.7, 0.04, kar(YENI[2], 1.02));
  }
  function merdiven() {
    const M = kenar(p[0], p[1]), n = 6, b = 1.18, y0 = 1.98, dh = y0 / (n + 0.6), c = (z = r) => kar(sec(r() < 0.6 ? SIL : ESKI, z), 0.917 + z() * 0.106), blok = (u, h, w, yk) => { kutu("kyTas", M, u, h + yk * 0.45, w, yk * 0.55, 0, b + 0.05, c()); kutu("kyTas", M, u, h, w * 0.86, yk * 0.46, 0, b - 0.02, c()); };
    // Ortadaki dolgu duvar: yukarı doğru daralır, ortasında mezar odası kapısı
    const yr = (h) => 1.22 - 0.62 * Math.min(1, Math.max(0, h) / 1.72), F = (u, h, d = 0) => M(u, h, d + b - 0.12), HS = [-0.5, 0, 0.42, 0.82, 1.24, 1.72]; orgu(F, HS, (h) => [-yr(h), yr(h)], (z) => kar(sec(YENI, z), 0.862 + z() * 0.077), { en: [0.5, 0.95], delik: [{ u0: -0.38, u1: 0.38, alt: -9, ust: () => 0.8 }] });
    for (const e of [-1, 1]) for (let i = 1; i < HS.length; i++) { const a = yr(HS[i - 1]), z = yr(HS[i]); Y("Tas").dort(M(e * a, HS[i - 1], 0), M(e * a, HS[i - 1], b - 0.12), M(e * z, HS[i], b - 0.12), M(e * z, HS[i], 0), [0, 0, 0.3, 0, 0.3, 0.1, 0, 0.1], kar(sec(YENI), 0.75)); }
    kutu("kyTas", M, 0, y0 - 0.2, 1.62, 0.2, 0, b + 0.1, c()); kutu("kyTas", M, 0, y0 - 0.32, 1.3, 0.13, 0, b, c());
    for (const e of [-1, 1]) for (let i = 1; i <= n; i++) blok(e * (0.66 + (i - 0.5) * 0.215), y0 - i * dh - 0.3, 0.42, 0.3);
    yanlar("kyDuz", F, [[-0.38, 0], [-0.38, 0.8], [0.38, 0.8], [0.38, 0]], 0, -0.3, kar(YENI[1], 0.7)); const kp = renk("#3c4557"); kutu("kyBoya", F, 0, 0, 0.76, 0.8, -0.3, -0.25, kp); kutu("kyBoya", F, 0, 0.36, 0.7, 0.03, -0.25, -0.235, kar(kp, 0.8)); kutu("kyDemir", F, -0.27, 0.42, 0.05, 0.09, -0.25, -0.22, renk("#8d8f90"));
  }
  /* ================= Mescit katı ================= */
  function icOda() {
    const Q = [P(-ICW, ICD[0]), P(ICW, ICD[0]), P(ICW, ICD[1]), P(-ICW, ICD[1])], c = (z, u, h) => kar(sec(IC, z), (0.982 + z() * 0.077) * (1 - 0.2 * Math.exp(-(h - ES) / 0.5))), tz = sivriF(ICW, TH, TZ, 0, 0.75), opt = { ad: "X", en: [0.6, 1.15], g: 0.003, dd: 0.01, kal: null, derz: renk("#6f6e69") };
    const ort = (M, H, U, d = []) => K.tasDuvarIc(M, H, U, c, { ...opt, delik: d }), F = Array.from({ length: 4 }, (_, k) => { return kenar(Q[k], Q[(k + 1) % 4]); }); // odadan bakana göre
    const HH = sirala(ES, TZ, 0.35), HK = sirala(TZ, TZ + TH - 0.02, 0.33), tersi = (h) => { let a = 0, b = ICW; for (let i = 0; i < 14; i++) { const q = (a + b) / 2; tz(q) > h ? (a = q) : (b = q); } return a; };
    // F0 güney (mihrap), F2 kuzey (kapı); doğu ve batı düz duvar, üstü tonoz
    for (const k of [0, 2]) { const w = KW, d = k ? [{ u0: -w, u1: w, alt: -9, ust: KU }] : [{ u0: -0.37, u1: 0.37, alt: -9, ust: kavsaraF(MH) }]; ort(F[k], HH, [-ICW, ICW], d); ort(F[k], HK, (h) => { const q = tersi(h); return [-q, q]; }, k ? [] : d); }
    for (const k of [1, 3]) { const M = F[k]; ort(M, HH, [-M.w, M.w], [{ u0: -0.42, u1: 0.42, alt: 2.95, ust: () => 4.05 }]); for (const [a, b] of [[[-0.42, 2.95], [-0.42, 4.05]], [[-0.42, 4.05], [0.42, 4.05]], [[0.42, 4.05], [0.42, 2.95]], [[0.42, 2.95], [-0.42, 2.95]]]) S.b("icKyDuz").dort(M(...a, 0), M(...b, 0), M(b[0] * 0.8, b[1], -0.6), M(a[0] * 0.8, a[1], -0.6), [0, 0, 0.2, 0, 0.2, 0.15, 0, 0.15], IC[2]); S.b("icKyGun").dort(M(-0.34, 2.95, -0.6), M(0.34, 2.95, -0.6), M(0.34, 4.05, -0.6), M(-0.34, 4.05, -0.6), [0, 0, 1, 0, 1, 1, 0, 1], B); for (let i = 1; i < 5; i++) cubuk(S, "icKyDuz", M(-0.34 + i * 0.136, 2.95, -0.5), M(-0.34 + i * 0.136, 4.05, -0.5), 0.011, renk("#2f3431"), 5); for (let i = 1; i < 6; i++) cubuk(S, "icKyDuz", M(-0.36, 2.95 + i * 0.183, -0.49), M(0.36, 2.95 + i * 0.183, -0.49), 0.011, renk("#2f3431"), 5); }
    // Tonoz taşları
    { const yol = sivriN(ICW, TH, TZ, 60, 0, 0.75), s = [0]; for (let i = 1; i < yol.length; i++) s.push(s[i - 1] + Math.hypot(yol[i][0] - yol[i - 1][0], yol[i][1] - yol[i - 1][1])); const T = s.at(-1), nk = (v) => { let i = 1; while (i < yol.length - 1 && s[i] < v) i++; const t = (v - s[i - 1]) / (s[i] - s[i - 1]), a = yol[i - 1], b = yol[i], l = s[i] - s[i - 1]; return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, (b[1] - a[1]) / l, -(b[0] - a[0]) / l]; }, L = ICD[1] - ICD[0], M = (u, v, d = 0) => { const [x, h, nx, nh] = nk(Math.min(T, Math.max(0, v))); return N(x + nx * d, ICD[0] + L / 2 - u, h + nh * d); }; K.tasDuvarIc(M, sirala(0, T, 0.36), [-L / 2, L / 2], (z) => c(z, 0, 9), opt); }
    S.b("icKyDuz").duz([Q[0], Q[3], Q[2], Q[1]], null, g + ES, renk("#4f6a63")); const HL = [[-2.1, -2.75], [2.1, -2.75], [2.1, 0.4], [-2.1, 0.4]].map(([u, d]) => N(u, d, ES + 0.014)); S.b("icKyHali").dort(HL[0], HL[1], HL[2], HL[3], [1, 0, 0, 0, 0, 1, 1, 1], B);
    // fotoğraftaki küçük seccadeler
    for (const [u, w, c1, c2] of [[-0.05, 0.36, "#1d3a2c", "#8fa07a"], [0.85, 0.34, "#2f8a86", "#bcd9cf"], [-0.95, 0.42, "#7d8794", "#b7c0c6"]]) for (const [e, z, q] of [[0, 0.02, c1], [0.05, 0.024, c2], [0.08, 0.028, c1]]) S.b("icKyDuz").dort(N(u + w - e, -2.6 + e, ES + z), N(u - w + e, -2.6 + e, ES + z), N(u - w + e, -1.45 - e, ES + z), N(u + w - e, -1.45 - e, ES + z), [0, 0, 0.2, 0, 0.2, 0.3, 0, 0.3], renk(q));
    // Yeşil boyalı mihrap
    const M = F[0], ys = renk("#3f7a68"), ks = renk("#27443f"), mk = MH, w = 0.37, dr = 0.3, kn = kavsaraN(mk, 60), H = ES + 0.01; pano("icKyBoya", M, [[-0.52, H], [-w, H], ...kn, [w, H], [0.52, H], ...sivriN(0.52, 0.62, 4.0, 30).reverse()], 0.03, ys); kutu("icKyBoya", M, 0, ES, 0.9, 2.35, -dr - 0.03, -dr - 0.004, ks); kutu("icKyDuz", M, 0, ES - 0.02, 0.8, 0.035, -dr, 0.03, ks); const dis = kemerYolu(0.52, 0.62, 4.0, H, 30); yanlar("icKyBoya", M, dis, 0.03, -0.02, kar(ys, 0.7)); yanlar("icKyDuz", M, [[-w, H], ...kn, [w, H]], 0.03, -dr, kar(ys, 0.6)); pano("icKyBoya", M, [[-w, H], [w, H], ...kn.slice().reverse()], -dr, ks); for (let i = 1; i < 5; i++) kutu("icKyDuz", M, 0, H + i * 0.36, 2 * w, 0.006, -dr, -dr + 0.004, kar(ks, 0.6));
    for (let i = 0; i < 3; i++) kutu("icKyBoya", M, 0, mk[i][0], 2 * mk[i][1], 0.03, -dr, -dr + 0.08 + i * 0.05, kar(ks, 0.75)); profil(S.b("icKyDuz"), M, cerceveYolu(0.68, H, 4.78), [[0, 0.002, 0.7], [0, 0.012], [-0.03, 0.012], [-0.03, 0.002, 0.7]], IC[1]);
    // kapı geçidi: tonozlu dar aralık
    const gd = [4.3 - 0.72 - 0.3, ICD[1]], yol = [[-KW, ES], ...Array.from({ length: 11 }, (_, i) => { const u = -KW + (2 * KW * i) / 10; return [u, KU(u)]; }), [KW, ES]]; for (let i = 1; i < yol.length; i++) S.b("icKyDuz").dort(N(yol[i - 1][0], gd[0], yol[i - 1][1]), N(yol[i][0], gd[0], yol[i][1]), N(yol[i][0], gd[1], yol[i][1]), N(yol[i - 1][0], gd[1], yol[i - 1][1]), [0, 0, 0.1, 0, 0.1, 0.1, 0, 0.1], kar(IC[0], 0.8)); S.b("icKyDuz").dort(N(-KW, 3.6, ES + 0.004), N(KW, 3.6, ES + 0.004), N(KW, 3.1, ES + 0.004), N(-KW, 3.1, ES + 0.004), [0, 0, 0.2, 0, 0.2, 0.1, 0, 0.1], IC[0]);
  }
  function cevre() {
    // 1993 ve 2010'lardaki karelerde ağaçlı çim; uzakta babalı alçak parmaklık
    const c = renk("#c9c2b4"), d = renk("#33393a"), yol = [P(-13.5, 13), P(-13.5, -12)]; K.cit(yol, 1.05, d, { ara: 0.16, uc: false }); for (let i = 0; i <= 6; i++) { const q = P(-13.5, 13 - i * 4.16), y = S.h(...q); S.kutu("kyDuz", q, K.n0, y - 0.2, 0.42, 0.42, 1.45, c); S.kutu("kyDuz", q, K.n0, y + 1.25, 0.52, 0.52, 0.09, kar(c, 1.05)); }
    for (const u of [-3.1, 3.1]) { const q = P(u, 5.7), y = S.h(...q); S.kutu("kyDuz", q, K.t0, y, 0.72, 0.42, 0.05, renk("#8f8a82")); for (let i = 0; i < 5; i++) S.kutu("kyKara", P(u - 0.24 + i * 0.12, 5.7), K.t0, y + 0.047, 0.05, 0.3, 0.006); }
    K.otlar(Array.from({ length: cep ? 24 : 70 }, () => { const k = (r() * 4) | 0, M = kenar(p[k], p[(k + 1) % 4]), q = M((r() * 2 - 1) * M.w, 0, 0.09 + r() * 0.08); return [q[0], q[1]]; }), YESIL, 0.09);
  }
  // Sağda uzun boylu yaşlı ağaçlar, solda parkın çam kümesi
  { const once = o.yap; o.yap = () => { once(); const A2 = sokakK(S, 511); agacKoy(S, [["cinar", P(9.4, 0.6), 1.45, "ihlamur"], ["cinar", P(10.6, -3.4), 1.5, "ihlamur"], ["cinar", P(12.6, 4.6), 1.35, "ihlamur"], ["cam", P(-15.6, -5), 0.5, "karacam"], ["cam", P(-17.4, -1.6), 0.45, "karacam"], ["cam", P(-18, -8.4), 0.55, "karacam"], ["cam", P(-14.6, -10.6), 0.5, "karacam"]]); }; }
  { const b0 = { ...o.bakis }, k0 = o.hedefKay || [0, 0]; o.bakisSec = () => { const dik = globalThis.innerWidth < globalThis.innerHeight * 0.8; Object.assign(o.bakis, b0, dik ? { d: 23 } : {}); }; o.bakisSec(); } // dar telefon ekranında yapının tamamı sığsın
  return o;
}
void THREE; void ag;
