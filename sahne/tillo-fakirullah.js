// İSMÂİL FAKÎRULLAH TÜRBESİ (Siirt, Tillo): hocası İsmâil Fakîrullah ile talebesi Erzurumlu İbrâhim Hakkı'nın yattığı sekizgen kubbeli türbe, doğusunda koridor, küçük kubbeli iki bölüm ve ışık kulesi.
// Dayanak: Dosseman'ın Commons'taki fotoğrafları (2010, CC BY-SA 4.0), 2003 tarihli kamu malı güney görünüşü, OpenStreetMap sınırı. Ölçüler fotoğrafların konum ve mercek bilgisinden ortak çözümle çıkarıldı; kule boyunda pay ±0,5 m'dir.
// Kulenin sekiz köşeli ve yaklaşık 10 m oluşu: Çırak ve Yörük, Siirt Üniversitesi 2015 (DergiPark 160434).
// Yerel eksen (a, b): başlangıç sekizgenin ortası, a koridor boyunca doğuya, b kuzeye, metre. h: koridorun güneyindeki yerden.
import { cevre30 } from "./bulut-d-cevre30.js";
import * as THREE from "three";
import { renk, B, uz, ccw, ofset, icinde, bahce } from "./yapi.js";
import { rasgele, doku } from "./dokular.js";
import { unutulacak } from "./foto.js";
import { cubuk } from "./hudayi.js";
import { yuz, yum, sekilN, dortN, cokTorna, blok } from "./bursa-ortak.js";
import { tilloMalzeme, T_, kar, kemN, basN, sacakT, etek, sahide, yaprakYig } from "./tillo-doku.js";
import { fkIc, fkCanli } from "./tillo-fakirullah-ic.js";

const PI = Math.PI, T8 = Math.tan(PI / 8), ACI = (-20.8 * PI) / 180, DEM = renk("#93a0a2"), AHS = renk("#7a4b2a"), KUR = [0.4, 0.4, 0.42];
export const sekP = (ap, c = [0, 0]) => Array.from({ length: 8 }, (_, i) => { const t = PI / 8 + (i * PI) / 4, q = ap / Math.cos(PI / 8); return [c[0] + q * Math.cos(t), c[1] + q * Math.sin(t)]; });
/* Odaların iç sınırları (a, b), iç zemin ve tavan yükseklikleri */
export const OD = { sek: sekP(3.5), kor: [[4.7, -1.75], [14, -1.75], [14, 2], [4.7, 2]], gir: [[12.12, -5.85], [14.5, -5.85], [14.5, -3.05], [12.12, -3.05]], sal: [[12.5, -9.65], [16.6, -9.65], [16.6, -6.3], [12.5, -6.3]], ZS: 0.15, ZK: -0.3 };
export const KAPI = { bat: [0, 0], gb: -4.6 };

// Fotoğrafta taş koyu bal rengi, kurşun örtü neredeyse siyah. Ortak malzemenin kopyası boyanır, öteki Tillo türbeleri değişmez.
let tasD = null; unutulacak(() => (tasD = null));
const tasDoku = () => (tasD ||= doku(blok(8803, ["#c98f55", "#b87f48", "#d39c63", "#a9733f", "#c4884e", "#bd8a58"], { sira: 9, w0: 0.4, w1: 0.95, derz: "#f0d3a8", dg: 6, yas: 0.24 })));
function fkMalzeme() {
  const m = { ...tilloMalzeme() }, boya = (ad, r, g, b) => { const e = m[ad], k = e.clone(); k.onBeforeCompile = e.onBeforeCompile; k.customProgramCacheKey = e.customProgramCacheKey; k.color.multiply(new THREE.Color(r, g, b)); m[ad] = k; };
  boya("tlTas", 0.8, 0.78, 0.8); m.tlTas.map = tasDoku(); boya("tlKur", 0.17, 0.16, 0.18); boya("tlDuz", 0.72, 0.6, 0.48); return m;
}
export function tilloFakirullah(S) {
  const kay = S.t?.kay || [0, 0], ca = Math.cos(ACI), sa = Math.sin(ACI), C0 = [-4.9 - kay[0], -0.9 - kay[1]], K = (a, b) => [C0[0] + a * ca - b * sa, C0[1] + a * sa + b * ca], ab = (x, y) => { const X = x - C0[0], Y = y - C0[1]; return [X * ca + Y * sa, -X * sa + Y * ca]; }, kp = (L) => L.map((q) => K(...q));
  const u = [ca, sa], v = [-sa, ca], g = S.ham(...K(6, -4.5)), w = (a, b, h) => [...K(a, b), g + h], cep = S.cep, r = rasgele(1734);
  const SK = sekP(4.1), KOR = [[3.2, -2.4], [13.2, -2.4], [13.2, 2.65], [3.2, 2.65]], TAB = [[13, -2.6], [15.7, -2.6], [15.7, 3.2], [13, 3.2]], RR = [[12.2, -10.1], [17.1, -10.1], [17.1, -2.2], [11.3, -2.2]], TOP = [SK, KOR, TAB, RR];
  // Zemin: güneyde düz, kuzey ve doğuda aşağı; yapının altı iç döşemenin altına iner
  const hedefY = (a, b) => 0.18 * (1 - yum(-9, -3, a)) - 0.6 * yum(11.8, 18.5, a) - 0.55 * yum(-0.5, 5, b) * (0.25 + 0.75 * yum(-5, 6, a)), disa = (a, b) => Math.max(0, Math.hypot(Math.max(0, -4.5 - a, a - 17.5), Math.max(0, -10.5 - b, b - 4.5)));
  const icKap = (a, b, e) => TOP.some((p) => icinde(ofset(p, e), a, b));
  function yer(x, y, h) { const [a, b] = ab(x, y); if (Math.abs(a - 6) > 45 || Math.abs(b + 3) > 45) return h; const d = disa(a, b), z = g + hedefY(a, b), q = z + (h - z) * yum(3, 17, d); return d < 0.6 && (icKap(a, b, -0.42) || (b < -2.6 && icinde(ofset(RR, -0.2), a, b))) ? g - 0.95 : q; }
  let kat = g - 0.3; const eng = [], el = (p, x, y) => x > p[0][0] + 0.3 && x < p[1][0] - 0.3 && y > p[0][1] + 0.3 && y < p[2][1] - 0.3;
  function serbest(x, y) {
    const [a, b] = ab(x, y); if (a < -5 || a > 18 || b < -11 || b > 4.2) return; const m = Math.max(Math.abs(a), Math.abs(b), (Math.abs(a) + Math.abs(b)) * Math.SQRT1_2), dolu = eng.some(([p, q, s, t]) => a > p - 0.22 && a < q + 0.22 && b > s - 0.22 && b < t + 0.22);
    kat = g + OD.ZK; if (a < 4.9 && Math.abs(b) < 0.36 && a > 2.9) { kat = g + OD.ZS; return true; } if (m < 3.25) { kat = g + OD.ZS; return (a > 2.95 && b > -2.6 && b < 1.9) || (b < -2.4 && a > -2.3); }
    if (el(OD.kor, a, b)) { if (a < 5.5 && Math.abs(b) < 0.8) kat = g; return !dolu; } if (a > 12.35 && a < 13.65 && b < -1.3 && b > -3.6) { kat = g + (b > -2.6 ? 0.15 : OD.ZK); return true; } if (el(OD.gir, a, b)) return !dolu; if (Math.abs(b - KAPI.gb) < 0.32 && a > 10.7 && a < 12.6) return true; if (Math.abs(a - 13.1) < 0.28 && b < -5.4 && b > -6.8) return true; if (el(OD.sal, a, b)) return !dolu;
    if (icKap(a, b, 0.3)) return false; return undefined;
  }
  const o = {
    merkez: K(6, -2), C: K(6, -2), yari: 11, on: [-v[0], -v[1]], yer, serbest, get icKat() { return kat; }, g, K, ab, u, v, w, eng, OD, T: (a, b) => K(a, b), icMerkez: K(0, 0), tepe: 12.4, yayDar: [-9, 3], vakit: "ogle", eskiMezar: true, insanOto: 0, hedefKay: [0, 0], engeller: [], yama: { m: K(6, -3), y: 15 },
    sil: (b) => { const x = b.m[0] + kay[0], y = b.m[1] + kay[1]; return /Fakirullah/i.test(b.ad || "") || Math.hypot(x + 1, y + 2) < 13; }, dolu: TOP.map((p) => ccw(kp(p))),
    alan: [["cim", ccw(kp([[-34, -30], [30, -34], [34, 10], [20, 14], [-34, 18]]))], ["tuglaZ", kp([[-30, -15.6], [-4, -14.2], [10, -15.6], [27, -17], [27, -15.2], [10, -13.9], [-4, -12.5], [-30, -13.9]])], ["kaldirimZ", kp([[9.9, -13.9], [11.6, -14], [11.7, -9.6], [11.6, -2.4], [9.3, -2.4], [9.8, -5.6]])], ["kaldirimZ", kp([[11.6, -12.2], [19.2, -12.2], [19.2, 5.4], [6, 5.4], [6, 3.9], [17.7, 3.9], [17.7, -10.8], [11.6, -10.8]])]],
    agac: [["cinar", ...K(-13, -9.5), 0.62], ["cinar", ...K(-14.6, 8.6), 0.62], ["cam", ...K(-6.4, 6.2), 0.42], ["cinar", ...K(-22, -25), 0.85], ["cinar", ...K(-20, -11), 0.95], ["cinar", ...K(-22, 8), 0.9], ["cinar", ...K(23, -10), 0.72], ["cinar", ...K(25, 7), 0.85], ["servi", ...K(33, -9), 1.35], ["cinar", ...K(1.5, 13), 0.8], ["cinar", ...K(-9, 13), 0.85], ["cinar", ...K(12, 13.5), 0.75], ["cinar", ...K(28, -24), 0.95]],
    bakis: { u: [K(0.14, -1)[0] - K(0, 0)[0], K(0.14, -1)[1] - K(0, 0)[1]], e: 0.095, d: 29 }, yuru: [...K(6, -12), ...K(6, 0)], icMalzeme: () => fkMalzeme(), icCanli: (Q, sahne) => fkCanli(o, S, Q, sahne)
  };
  o.ziyaret = () => [
    { yol: [w(-4, -21, 4.2), w(1.2, -16.4, 1.75)], bak: w(6, 0, 4.2), ad: "İsmâil Fakîrullah Türbesi", yazi: "Burada İsmâil Fakîrullah Hazretleri ile talebesi Erzurumlu İbrâhim Hakkı Hazretleri yan yana yatar. Büyük kubbenin altı türbedir. Yanındaki koridor küçük kubbeli iki bölüme ve kuleye bağlanır." },
    { yol: [w(7.4, -12.4, 1.9), w(9.4, -6.6, 1.72)], bak: w(11.9, -4.3, 1.4), ad: "Kapı", yazi: "Türbeye doğudaki küçük kubbeli bölümden girilir. Çevredeki hazirede kavuklu, eski mezar taşları vardır." },
    { yol: [w(10.9, -4.6, 1.5), w(13, -4.5, 1.35), w(13, -2.4, 1.6), w(11.7, 0.5, 1.35)], bak: w(5.2, -0.5, 0.7), ad: "Koridor", yazi: "Koridorda Fakîrullah ailesinden kişilerin ve başka Tilloluların eski mezarları durur. Duvardaki levhada “Anlarsa uzağım yakınımdır, anlamazsa yakınım uzağımdır” yazar. Karşıdaki basamaklar asıl türbeye çıkar." },
    { yol: [w(7, 0.1, 1.35), w(4.6, 0, 1.75), w(3.1, -0.5, 1.8), w(2.75, -2.25, 1.85), w(0.6, -2.85, 1.9), w(-1.3, -2.9, 1.95)], bak: w(-1.5, -0.2, 1.2), ad: "İsmâil Fakîrullah Hazretleri", yazi: "Ortadaki en büyük sanduka İsmâil Fakîrullah Hazretleri'nindir. Levhasında doğumu 1657, vefatı 1734 diye yazılıdır. Burada ayakta, sessizce Fâtiha okunur." },
    { yol: [w(0.6, -2.85, 1.9), w(2.7, -2.2, 1.85), w(3.12, 0.1, 1.9)], bak: w(0.6, 1.1, 1.1), ad: "Erzurumlu İbrâhim Hakkı", yazi: "Kuzeydeki sanduka, “Mârifetnâme”nin yazarı Erzurumlu İbrâhim Hakkı Hazretleri'nindir. Çocukken babasıyla buraya geldi, Fakîrullah Hazretleri'nin talebesi oldu. Levhasında vefatı 1780 diye yazılıdır." },
    { yol: [w(4.4, 0, 1.75), w(7, 0.2, 1.4), w(12.9, 0.3, 1.4), w(13, -4.2, 1.35), w(13.1, -6.6, 1.35)], bak: w(14.9, -8.5, 0.8), ad: "Salih Bey", yazi: "Güneydeki küçük kubbenin altında, levhasına göre Şirvan beylerinden Salih Bey yatar. Köşede kavuklu, eski bir mezar taşı durur." },
    { yol: [w(13, -4.4, 1.4), w(11, -4.6, 1.6), w(8.6, -9, 1.7), w(4, -15, 1.75)], bak: w(13.6, 1.5, 9), ad: "Işık kulesi", yazi: "Sekiz köşeli kuleyi, hocası için kurduğu ışık düzeninin parçası olarak İbrâhim Hakkı yaptırdı. 21 Mart ve 23 Eylül'de doğan güneşin ışığı, doğudaki tepede örülen duvarın penceresinden geçer, kuleden yansıyıp hocasının sandukasının başına düşerdi." },
    { yol: [w(12, -16.5, 1.5), (() => { const q = K(22, -15.6); return [...q, S.h(...q) + 1.7]; })()], bak: w(12, 0, 5.2), ad: "Düzenin bozuluşu", yazi: "Kaynaklara göre bu düzen 1960'lardaki onarımda pencerenin yeri değişince bozuldu. 2011'de gökbilimcilerin çalışmasıyla yeni bir pencere açıldı ve ışık yeniden sandukaya ulaştı." }
  ];
  o.insan = () => [[10.2, 1.35, -0.3, [6, -0.4], "dua", "amca"], [3.2, 1.2, 0.15, [0, 0.9], "bagli", "genc"], [9.4, 1.35, -0.3, [5, 0], "dua", "hanim"]].map(([a, b, h, q, d, k]) => [...K(a, b), g + h, K(...q), d, k, 1]);
  // Hazirede servi değil, sakız ve menengiç ağaçları baskındır: kendiliğinden dikilen servilerin çoğu yapraklıya döner
  const dik = Object.getPrototypeOf(S).serpistir; S.serpistir = function (b) { const Q = dik.call(this, b), L = Q.agac.servi, kal = []; L.forEach((q, i) => (i < 1 || i % 7 === 0 || Math.hypot(q[0], q[1]) > 260 ? kal : i % 3 ? Q.agac.cinar : []).push(i ? [q[0], q[1], q[2] * (i % 7 ? 0.72 : 1)] : q)); Q.agac.servi = kal; for (const t of Object.keys(Q.agac)) Q.agac[t] = Q.agac[t].filter((q) => { const [a, c] = ab(q[0], q[1]); return !(a > -36 && a < -8 && c > -7 && c < 7.6); }); const uz2 = ([x, y]) => { const [a, c] = ab(x, y); return !(a > -9 && a < 24 && c < -10 && c > -42) || (Math.sin(x * 12.9 + y * 78.2) > 0.55 && c > -26); }; const uz3 = (q) => { const [a, c] = ab(q[0], q[1]), d = Math.hypot(a - 4, c + 3); return uz2(q) && (d > 62 || (d > 27 && Math.sin(q[0] * 9.1 + q[1] * 31.7) > (a < 0 ? 0.7 : 0.35))); }; Q.tas = Q.tas.filter(uz3); Q.yeni = Q.yeni.filter(uz3); Q.cimen = Q.cimen.filter((_, i) => i % 3 === 0); return Q; };
  o.yap = () => { S.yollar = S.yollar.map((y) => (y.p.some((q) => Math.hypot(q[0] - o.merkez[0], q[1] - o.merkez[1]) < 34) ? { ...y, tur: "path" } : y)); sekizgen(); koridor(); kucukOda(); kule(); hazire(); fkIc(S, o); };

  /* ---------- Yapı ---------- */
  const Y = (p, q) => { const F = yuz(S, K(...p), K(...q), g); F.px = (c) => { const m = K(...c); return (m[0] - (K(...p)[0] + K(...q)[0]) / 2) * F.d[0] + (m[1] - (K(...p)[1] + K(...q)[1]) / 2) * F.d[1]; }; return F; };
  const T = "tlTas", kpc = (p) => ccw(kp(p));
  // Demir parmaklık: düğümlü lokma; arkada ahşap çerçeveli cam
  function parmak(F, x, W, y, H, renkD = DEM) {
    F.kutu("tlCam", x, y, -0.21, W, H, 0.02); for (const s of [-1, 1]) F.kutu("tlAhsap", x + s * (W / 2 - 0.04), y, -0.17, 0.08, H, 0.07, AHS); for (const q of [0, H * 0.68, H - 0.08]) F.kutu("tlAhsap", x, y + q, -0.17, W, 0.08, 0.07, AHS); F.kutu("tlAhsap", x, y, -0.17, 0.07, H, 0.07, AHS);
    const n = Math.max(3, Math.round(W / 0.17)), m = Math.max(3, Math.round(H / 0.2)), D = 0.013, z = -0.05; for (let i = 1; i < n; i++) cubuk(S, "tlDemir", F.V(x - W / 2 + (i * W) / n, y, z), F.V(x - W / 2 + (i * W) / n, y + H, z), D, renkD, 5); for (let j = 1; j < m; j++) cubuk(S, "tlDemir", F.V(x - W / 2, y + (j * H) / m, z), F.V(x + W / 2, y + (j * H) / m, z), D, renkD, 5);
    if (!cep) for (let i = 1; i < n; i++) for (let j = 1; j < m; j++) F.kutu("tlDemir", x - W / 2 + (i * W) / n, y + (j * H) / m - 0.026, z, 0.05, 0.05, 0.05, renkD);
  }
  const halka = (p, d) => p.map((q, i) => { const a = p[(i + p.length - 1) % p.length], c = p[(i + 1) % p.length], n = (s, t) => { const l = uz(s, t) || 1; return [(t[1] - s[1]) / l, -(t[0] - s[0]) / l]; }, m = n(a, q), k = n(q, c), e = Math.max(0.5, 1 + m[0] * k[0] + m[1] * k[1]); return [q[0] + ((m[0] + k[0]) / e) * d, q[1] + ((m[1] + k[1]) / e) * d]; });
  function sekizgen() {
    const D = sekP(3.62); for (let i = 0; i < 8; i++) {
      const j = (i + 1) % 8, yon = (i + 1) % 8, F = Y(SK[i], SK[j]), L = F.l / 2, pen = yon === 2 || yon === 4 || yon === 6, dogu = yon === 0, del = pen ? [dortN(-0.425, 0.425, 0.95, 2.25), kemN(0, 0.72, 4.62, 1.24)] : dogu ? [dortN(-0.6, 0.6, OD.ZS - 0.02, 2.3)] : [];
      F.sek(T, sekilN(dortN(-L, L, -2.6, 6.5), del), -0.2, 0.2);
      if (pen) { parmak(F, 0, 0.85, 0.95, 1.3); F.pano("tlKafes", sekilN(kemN(0, 0.72, 4.62, 1.24)), -0.12, B, [1, 1.7]); const dis = Array.from({ length: 19 }, (_, k) => [0.76 * Math.cos((k / 18) * PI), 2.52 + 0.74 * Math.sin((k / 18) * PI)]); F.serit("tlDuz", dis, 0.06, 0.04, { kapali: false, r: renk("#e6bd92") }); for (const s of [-1, 1]) F.kutu("tlDuz", s * 0.73, 2.5, 0.008, 0.055, 0.04, 0.028, renk("#c99a6e")); F.yuzey(T, sekilN([...dis.map(([x, y]) => [x * 0.93, y - 0.03])]), 0.006, 0.25, [0.93, 0.92, 0.91]); F.kutu("tlDuz", 0, 0.87, 0.03, 1.05, 0.08, 0.1, renk("#caa078")); }
      const G = Y(D[i], D[j]), Lg = G.l / 2, dp = pen || dogu; G.sek(T, sekilN(dortN(-Lg, Lg, 6.5, 8.25), dp ? [kemN(0, 0.67, 7.12, 0.86)] : []), -0.17, 0.17); if (dp) G.pano("tlKafes", sekilN(kemN(0, 0.67, 7.12, 0.86)), -0.12, B, [1, 1.2]);
    }
    sacakT(S, kpc(SK), g + 6.26, renk("#e0b088"), { d: 0.26, h: 0.3, kur: 0.08 }); etek(S, kp(sekP(4.41)), kp(sekP(3.66)), g + 6.64, g + 6.76); sacakT(S, kpc(D), g + 8.0, renk("#e0b088"), { d: 0.24, h: 0.3, kur: 0.08 }); etek(S, kp(sekP(3.91)), kp(sekP(3.3)), g + 8.38, g + 8.5);
    kubT(K(0, 0), g + 8.52, 3.38, 1.98, 48); kaburga(K(0, 0), g + 8.52, 3.38, 1.98, 24); alemT(K(0, 0), g + 10.42, 1.0);
    // batı ve kuzey dibindeki alçak taş seki
    S.silme("tlDuz", kpc(SK), g - 1.4, 1.5 - 0.02, 0.24, renk("#c9a27a"));
  }
  function kubT(m, y, q, H, n) { S.torna("tlKur", m, Array.from({ length: 15 }, (_, i) => [Math.max(0.01, q * Math.cos((i / 14) * PI / 2)), y + H * Math.sin((i / 14) * PI / 2)]), n, B, 8, 0.5); }
  function kaburga(m, y, q, H, n) { for (let i = 0; i < n; i++) { const t = (i / n) * 2 * PI; let e = null; for (let k = 0; k <= 10; k++) { const f = (k / 10) * 1.5, p = [m[0] + Math.cos(t) * q * Math.cos(f), m[1] + Math.sin(t) * q * Math.cos(f), y + H * Math.sin(f) + 0.012]; if (e) cubuk(S, "tlKur", e, p, 0.022, KUR, 4); e = p; } } }
  // Bronz alem: üst üste topuzlar, tepede hilal
  function alemT(m, y, k) { S.torna("tlBronz", m, [[0.3, -0.06], [0.2, 0.06], [0.07, 0.14], [0.06, 0.3], [0.22, 0.46], [0.24, 0.55], [0.17, 0.68], [0.05, 0.78], [0.05, 0.92], [0.15, 1.02], [0.16, 1.08], [0.05, 1.2], [0.04, 1.32], [0.1, 1.4], [0.03, 1.5], [0.02, 1.62]].map(([a, b]) => [a * k, y + b * k]), 14); S.b("tlBronz").geo(new THREE.TorusGeometry(0.13 * k, 0.024 * k, 6, 18, 4.9), new THREE.Matrix4().makeTranslation(m[0], y + 1.74 * k, -m[1]).multiply(new THREE.Matrix4().makeRotationZ(PI / 2 + 0.7))); }
  function koridor() {
    // güney duvarı: üç pencere, üstlerinde hafifletme kemeri
    const G = Y([3.2, -2.4], [12.2, -2.4]), pn = [4.8, 7.8, 10.4].map((a) => [G.px([a, -2.4]), 0.7]), h2 = G.l / 2, xa = G.px([8.4, -2.4]);
    G.sek(T, sekilN([[-h2, -2.6], [h2, -2.6], [h2, 4.1], [xa, 4.1], [xa, 3.15], [-h2, 3.15]], pn.map(([x, W]) => dortN(x - W / 2, x + W / 2, 0.97, 1.7))), -0.2, 0.2); for (const [x, W] of pn) { parmak(G, x, W, 0.97, 0.73, renk("#a9c4c6")); G.serit("tlDuz", Array.from({ length: 11 }, (_, k) => [x + 0.52 * Math.cos(PI * (0.16 + 0.068 * k)), 1.62 + 0.42 * Math.sin(PI * (0.16 + 0.068 * k))]), 0.035, 0.006, { kapali: false, r: renk("#e6caa4") }); }
    const N = Y([13.2, 2.65], [3.2, 2.65]), xn = N.px([8.4, 2.65]); N.sek(T, sekilN([[-N.l / 2, -3.2], [N.l / 2, -3.2], [N.l / 2, 3.15], [xn, 3.15], [xn, 4.1], [-N.l / 2, 4.1]]), -0.42, 0.42);
    const W = Y([8.4, 2.65], [8.4, -2.4]); W.sek(T, sekilN(dortN(-W.l / 2, W.l / 2, 2.9, 4.1)), -0.3, 0.3);
    // batı parçası: beşik kurşun çatı; doğu parçası: silmeli düz saçak ve küçük kubbe
    const R1 = [0.8, 0.8, 0.8], k = S.b("tlKur"), q = (a, b, h) => w(a, b, h); for (const [b0, s] of [[-2.72, 1], [2.97, -1]]) { const e = s > 0 ? [3.3, 8.42] : [8.42, 3.3]; k.dort(q(e[0], b0, 3.16), q(e[1], b0, 3.16), q(e[1], 0.12, 3.86), q(e[0], 0.12, 3.86), [0, 0, 2.1, 0, 2.1, 1.2, 0, 1.2], R1); for (let a = 3.9; a < 8.3; a += 0.62) cubuk(S, "tlKur", q(a, b0, 3.18), q(a, 0.12, 3.88), 0.025, KUR, 4); cubuk(S, "tlKur", q(3.3, b0, 3.13), q(8.42, b0, 3.13), 0.05, KUR, 5); }
    G.kutu("tlDuz", (G.px([3.6, 0]) + xa) / 2, 2.98, 0.08, 4.9, 0.14, 0.26, renk("#e0b088")); N.kutu("tlDuz", (N.px([3.6, 0]) + xn) / 2, 2.98, 0.08, 4.9, 0.14, 0.26, renk("#e0b088"));
    const DP = [[8.4, -2.4], [13.2, -2.4], [13.2, 2.65], [8.4, 2.65]]; sacakT(S, kpc(DP), g + 3.88, renk("#e0b088"), { d: 0.2, h: 0.24, kur: 0.07 }); S.b("tlKur").duz(ccw(ofset(kpc(DP), 0.2)), null, g + 4.2, KUR); kucukKubbe([11.1, 0.12], 2.05, 4.2, 5.05, 1.02, 0.72);
    // kuzey duvarındaki taş külah
    const m = K(6.4, 2.4), f = ACI + PI / 8; cokTorna(S, "tlDuz", m, [[0.3, g + 2.9], [0.3, g + 3.4], [0.24, g + 3.46], [0.22, g + 4.75], [0.3, g + 4.82], [0.3, g + 4.92], [0.21, g + 4.94], [0.2, g + 5.36], [0.29, g + 5.42], [0.27, g + 5.5], [0.02, g + 6.05]], 8, f, renk("#d3a377")); for (let i = 0; i < 4; i++) { const t = ACI + (i * PI) / 2; S.kutu("tlDuz", [m[0] + Math.cos(t) * 0.18, m[1] + Math.sin(t) * 0.18], [Math.cos(t), Math.sin(t)], g + 5.0, 0.02, 0.1, 0.27, renk("#3b2a1e")); }
  }
  function kucukKubbe(c, ap, y0, y1, H, ka) { const p = sekP(ap, c), q = kpc(p); p.forEach((a, i) => { const F = Y(a, p[(i + 1) % 8]); F.sek(T, sekilN(dortN(-F.l / 2, F.l / 2, y0 - 0.25, y1)), -0.25, 0.25); }); sacakT(S, q, g + y1 - 0.2, renk("#e0b088"), { d: 0.16, h: 0.22, kur: 0.06 }); etek(S, kp(sekP(ap + 0.2, c)), kp(sekP(ap - 0.2, c)), g + y1 + 0.08, g + y1 + 0.2); kubT(K(...c), g + y1 + 0.16, ap - 0.14, H, 36); kaburga(K(...c), g + y1 + 0.16, ap - 0.14, H, 16); alemT(K(...c), g + y1 + 0.14 + H, ka); }
  function kucukOda() {
    const e = [[RR[3], RR[0]], [RR[0], RR[1]], [RR[1], RR[2]], [RR[2], [14.6, -2.2]]]; for (const [i, [p, q]] of e.entries()) { const F = Y(p, q), L = F.l / 2, del = []; let kx = 0, wx = 0; if (i === 0) { kx = F.px([11.6, KAPI.gb]); wx = F.px([11.85, -7.6]); del.push(basN(kx, 0.96, OD.ZK, 2.32, 0.12), dortN(wx - 0.35, wx + 0.35, 0.95, 1.7)); } if (i === 1) { wx = F.px([14.4, -10.1]); del.push(dortN(wx - 0.38, wx + 0.38, 0.95, 1.7)); }
      F.sek(T, sekilN(dortN(-L, L, -2.6, 2.75), del), -0.2, 0.2); if (i < 2) parmak(F, wx, i ? 0.76 : 0.7, 0.95, 0.75, renk("#a9c4c6"));
      if (i === 0) { // kapı: söve, basamak ve kavisli sundurma
        for (const s of [-1, 1]) F.kutu("tlDuz", kx + s * 0.55, OD.ZK, 0.02, 0.15, 2.37, 0.1, renk("#d6b48f")); F.kutu("tlDuz", kx, 2.02, 0.02, 1.25, 0.16, 0.1, renk("#d6b48f")); F.kutu("tlDuz", kx, -0.6, 0.35, 1.7, 0.34, 0.9, renk("#d9cbb6")); F.kutu("tlDuz", kx, -0.6, 0.75, 2.1, 0.5 - 0.12, 0.7, renk("#d2c4ae"));
        const n = 14, G2 = renk("#8d98a6"), sv = (t, z) => F.V(kx + 1.25 * Math.cos(t), 2.1 + 0.72 * Math.sin(t) - 0.12 * z, z); for (let k = 0; k < n; k++) { const a = (k / n) * PI, b = ((k + 1) / n) * PI; S.b("tlDemir").dort(sv(a, 0), sv(b, 0), sv(b, 1.1), sv(a, 1.1), [0, 0, 1, 0, 1, 1, 0, 1], G2); cubuk(S, "tlDemir", sv(a, 1.1), sv(b, 1.1), 0.025, renk("#5f6b78"), 5); } for (const s of [0, PI]) { cubuk(S, "tlDemir", sv(s, 0), sv(s, 1.1), 0.025, renk("#5f6b78"), 5); cubuk(S, "tlDemir", sv(s, 1.1), F.V(kx + 1.25 * Math.cos(s), 1.3, 0.02), 0.02, renk("#5f6b78"), 5); } S.b("tlDemir").geo(new THREE.ShapeGeometry(sekilN(Array.from({ length: 15 }, (_, k) => [kx + 1.25 * Math.cos((k / 14) * PI), 2.1 + 0.72 * Math.sin((k / 14) * PI)]))), F.mat(0, 0, 0.012), G2, 1);
        // açık duran ahşap kanat
        const D2 = F.at(kx - 0.46, -0.4), y1 = [D2[0] - F.n[0] * 0.9, D2[1] - F.n[1] * 0.9]; const Q = yuz(S, D2, y1, g); Q.kutu("tlAhsap", 0, OD.ZK, 0, 0.9, 2.2, 0.05, AHS); for (const z of [-0.03, 0.03]) for (const y of [0, 1.02]) Q.kutu("tlAhsap", 0, OD.ZK + 0.14 + y, z, 0.62, 0.76, 0.02, renk("#8f5a34")); }
    }
    const p = kpc(RR); sacakT(S, p, g + 2.6, renk("#e0b088"), { d: 0.24, h: 0.28, kur: 0.08 }); const ot = [14.45, -7.15]; etek(S, ccw(ofset(p, 0.27)), ccw(kp([[ot[0] - 2, ot[1] - 2.1], [ot[0] + 2, ot[1] - 2.1], [ot[0] + 2, ot[1] + 2.1], [ot[0] - 2, ot[1] + 2.1]])), g + 2.96, g + 3.3); kucukKubbe(ot, 2.2, 3.3, 3.95, 1.45, 0.72);
  }
  function kule() {
    TAB.forEach((p, i) => { const F = Y(p, TAB[(i + 1) % 4]); if (i === 0) F.sek(T, sekilN(dortN(-F.l / 2, F.l / 2, 2.8, 5.2)), -0.4, 0.4); else if (i === 3) { const x = F.px([13, 2.3]); F.sek(T, sekilN([[-F.l / 2, -3.4], [x, -3.4], [x, 2.85], [F.l / 2, 2.85], [F.l / 2, 5.2], [-F.l / 2, 5.2]]), -0.4, 0.4); } else F.sek(T, sekilN(dortN(-F.l / 2, F.l / 2, -3.4, 5.2)), -0.4, 0.4); }); /* kapı odasından koridora geçilen köşede kaidenin altı açık */ const q = kpc(TAB); sacakT(S, q, g + 5.0, renk("#e0b088"), { d: 0.18, h: 0.26, kur: 0.07 }); const c = K(14.35, 1.75), f = ACI + PI / 8, ck = 1 / Math.cos(PI / 8);
    etek(S, ccw(ofset(q, 0.2)), ccw(kp([[13.45, 0.85], [15.25, 0.85], [15.25, 2.65], [13.45, 2.65]])), g + 5.33, g + 5.75);
    const kes = []; for (let i = 0; i <= 8; i++) { const t = i / 8; kes.push([(1.0 - 0.34 * t) * ck, g + 5.3 + 6.5 * t]); } S0(kes);
    function S0(k) { const n = 8; for (let i = 1; i < k.length; i++) for (let j = 0; j < n; j++) { const a = f + (j * PI) / 4, b = a + PI / 4, P = (q, t) => [c[0] + q[0] * Math.cos(t), c[1] + q[0] * Math.sin(t), q[1]], e = (q) => q[0] * Math.sin(PI / 8), m = j * 0.23; S.b(T).dort(P(k[i - 1], a), P(k[i - 1], b), P(k[i], b), P(k[i], a), [m - e(k[i - 1]) / 4, (k[i - 1][1] - g) / 4, m + e(k[i - 1]) / 4, (k[i - 1][1] - g) / 4, m + e(k[i]) / 4, (k[i][1] - g) / 4, m - e(k[i]) / 4, (k[i][1] - g) / 4]); } }
    const D = renk("#d3a57a"), ap = 0.6; cokTorna(S, "tlDuz", c, [[0.72, g + 11.7], [0.8, g + 11.82], [0.88, g + 11.95], [0.88, g + 12.05], [0.2, g + 12.06]], 8, f, D);
    for (let j = 0; j < 8; j++) { const p = (q) => [c[0] + ap * ck * Math.cos(f + (q * PI) / 4), c[1] + ap * ck * Math.sin(f + (q * PI) / 4)], F = yuz(S, p(j), p(j + 1), g); F.sek("tlDuz", sekilN(dortN(-F.l / 2, F.l / 2, 12.04, 12.82), [kemN(0, 0.29, 12.14, 0.52)]), -0.12, 0.12, D); }
    cokTorna(S, "tlDuz", c, [[0.66, g + 12.8], [0.76, g + 12.88], [0.76, g + 12.96], [0.6, g + 12.98]], 8, f, D); S.torna("tlDuz", c, [[0.6, g + 12.96], [0.56, g + 13.14], [0.42, g + 13.34], [0.22, g + 13.48], [0.02, g + 13.54]], 16, renk("#ddcbb2")); S.torna("tlDuz", c, [[0.03, g + 13.5], [0.09, g + 13.6], [0.03, g + 13.7]], 10, renk("#cdb899")); alemT(c, g + 13.62, 0.4);
  }
  /* ---------- Hazire ---------- */
  function hazire() {
    const TK = T_(["#a89880", "#9a8b74", "#b3a48c", "#8b7f6c", "#a59178"]), DY = [-0.24, 0.97], bos = (x, y) => { const [a, b] = ab(x, y); return !icKap(a, b, 1.3) && !(a > 8.8 && a < 12.4 && b < -1.5) && !(b < -11.7 && b > -16.2) && !(a > 5 && a < 10 && b > -7.6 && b < -3) && !(a > 5.4 && a < 20 && b > 2) && !(a > 16 && a < 20); };
    const tas = (a, b, h, tip, eg, W = 0.4) => { const [x, y] = K(a, b); sahide(S, [x, y], [-0.99, 0.1], S.h(x, y), { H: h, W, tip, eg, r: TK[(r() * 5) | 0] }); };
    // batıdaki ve güneydeki tek tek seçilen taşlar
    for (const q of [[-5.6, -0.9, 1.45, 0, 0.03], [-5.4, 1.5, 1.2, 0, -0.06], [-7, -2.6, 1.5, 0, 0.04], [-8.8, -1.4, 1.35, 0, 0.22], [-9.6, -4.4, 1.55, 0, 0], [-11, -2.2, 1.2, 0, -0.08], [-7.6, -6.2, 1.5, 0, 0.05], [-1.4, -6.1, 1.2, 1, 0.1], [0.6, -6.8, 1.45, 1, -0.05], [2.9, -5.6, 1.3, 2, 0.28], [3.7, -6.7, 1.35, 1, 0.32], [4.4, -8.6, 1.0, 2, 0.05], [9.4, -9.3, 0.95, 1, 0.12], [13.9, -11.6, 1.0, 0, 0.04], [13.4, -21, 1.35, 2, 0.06], [3.6, -20.5, 1.1, 0, 0], [-3.4, -10.2, 1.3, 1, -0.2]]) tas(...q);
    for (let i = 0, n = 0; i < 900 && n < (cep ? 34 : 70); i++) { const a = -26 + r() * 52, b = -30 + r() * 44, [x, y] = K(a, b); if (!bos(x, y) || a > 20 || (Math.abs(a - 1) < 4 && b < -15)) continue; tas(a, b, (b < -11.5 && a > 2 ? 0.45 : 0.75) + r() * (b < -11.5 && a > 2 ? 0.35 : 0.7), [0, 1, 2][(r() * 3) | 0], (r() - 0.5) * 0.5, 0.34 + r() * 0.14); n++; }
    // devrik ve yarı gömülü taşlar
    for (let i = 0; i < 90; i++) { const a = -24 + r() * 44, b = -26 + r() * 34, [x, y] = K(a, b), t = r() * 3; if (!bos(x, y)) continue; const q = 0.14 + r() * 0.3, m = new THREE.Matrix4().makeRotationY(t).setPosition(x, S.h(x, y) + q * 0.08, -y).multiply(new THREE.Matrix4().makeScale(q * 1.5, q * 0.55, q)); S.b("tlDuz").geo(new THREE.DodecahedronGeometry(1, 0), m, TK[(r() * 5) | 0], 1); }
    // sütunlu, korkuluklu aile mezarlığı
    { const A0 = 5.9, A1 = 9.1, B0 = -6.9, B1 = -4.5, M = renk("#d2a676"), ks = [[A0, B0], [A1, B0], [A1, B1], [A0, B1]]; ks.forEach((p, i) => { const c = K(...p), y = S.h(...c); S.torna("tlDuz", c, [[0.19, y - 0.3], [0.19, y + 0.12], [0.13, y + 0.2], [0.115, y + 1.15], [0.17, y + 1.24], [0.2, y + 1.4], [0.2, y + 1.52], [0.02, y + 1.53]], 14, i === 1 ? renk("#b9946d") : M); const q = ks[(i + 1) % 4], F = Y(p, q), yk = Math.min(y, S.h(...K(...q))) - g; F.kutu("tlDuz", 0, yk - 0.35, 0, F.l, 0.5, 0.26, M); F.kutu("tlDuz", 0, yk + 0.74, 0, F.l, 0.11, 0.24, M); const n = Math.round(F.l / 0.34); for (let k = 0; k < n; k++) { const m = F.at(-F.l / 2 + ((k + 0.5) * F.l) / n); S.torna("tlDuz", m, [[0.08, g + yk + 0.15], [0.05, g + yk + 0.22], [0.095, g + yk + 0.38], [0.05, g + yk + 0.58], [0.08, g + yk + 0.74]], 8, M); } }); const c = K(7.5, -5.7), y = S.h(...c); S.kutu("tlDuz", c, u, y - 0.3, 2, 0.8, 0.75, renk("#cdbfa6")); for (const s of [-0.95, 0.95]) sahide(S, K(7.5 + s, -5.7), [-1, 0], y + 0.3, { H: 1, tip: s < 0 ? 0 : 2, r: TK[2] }); }
    // beyaz bahçe direkleri, yeşil kafesli mezar
    for (const [a, b] of [[5.2, -6.9], [-1.6, -11.8], [17.9, -12.6]]) { const c = K(a, b), y = S.h(...c); cubuk(S, "tlDemir", [...c, y - 0.2], [...c, y + 2.1], 0.035, renk("#e6e8e6"), 8); S.torna("tlDemir", c, [[0.07, y - 0.1], [0.07, y + 0.3], [0.04, y + 0.34]], 8, renk("#e6e8e6")); S.torna("fener", c, [[0.03, y + 2.1], [0.11, y + 2.2], [0.13, y + 2.32], [0.08, y + 2.42], [0.01, y + 2.46]], 10); S.lambaNok.push([...c, y + 2.3]); }
    { const c = [-4.9, 6.6], Q = [[-1.2, -0.65], [1.2, -0.65], [1.2, 0.65], [-1.2, 0.65]], YS = renk("#2f6b54"); Q.forEach((p, i) => { const q = Q[(i + 1) % 4], a = K(c[0] + p[0], c[1] + p[1]), b = K(c[0] + q[0], c[1] + q[1]), y = S.h(...K(...c)), n = Math.round(uz(a, b) / 0.16); for (const h of [0.1, 0.8, 1.5]) cubuk(S, "tlDemir", [...a, y + h], [...b, y + h], 0.016, YS, 5); for (let k = 0; k <= n; k++) { const m = [a[0] + ((b[0] - a[0]) * k) / n, a[1] + ((b[1] - a[1]) * k) / n]; cubuk(S, "tlDemir", [...m, y - 0.1], [...m, y + 1.5], 0.01, YS, 4); } }); sahide(S, K(c[0] - 0.8, c[1]), [-1, 0], S.h(...K(...c)), { H: 1.1, tip: 1, r: TK[1] }); }
    // alçak taş duvar
    const D = { harpusta: "tlHarp", kalin: 0.4 }; bahce(S, "tlMoloz", kp([[-16, 9.6], [-6, 9], [4, 9.4], [21.4, 7.6]]), 0.85, D); bahce(S, "tlMoloz", kp([[22, 7.4], [22.6, -2.6]]), 0.95, D); bahce(S, "tlMoloz", kp([[22.8, -5.8], [23.4, -26]]), 0.95, D);
    // kuru ot, süsen yaprakları, sakız fidanları
    const KO = T_(["#8a8a56", "#7a8048", "#a29a66", "#6f7a42", "#93895a"]), YS = T_(["#6d7f45", "#58703a", "#7f8c52"]), Yp = S.b("tlYap"), NO = cep ? 4200 : 13000;
    for (let i = 0; i < NO; i++) { const t = r() * 6.283, q = 3 + Math.sqrt(r()) * 27, c = K(5, -4), x = c[0] + Math.cos(t) * q, y = c[1] + Math.sin(t) * q; if (!bos(x, y)) continue; const z = S.h(x, y), yes = Math.sin(x * 0.7) + Math.cos(y * 0.55 + x * 0.2) > 0.35, H = (yes ? 0.32 : 0.22) + r() * 0.36, e = r() * 3.14, f = [Math.cos(e), Math.sin(e)], c2 = (yes ? YS : KO)[(r() * (yes ? 3 : 5)) | 0]; for (let k = 0; k < 3; k++) { const o2 = [x + (r() - 0.5) * 0.3, y + (r() - 0.5) * 0.3], W = yes ? 0.024 : 0.015, eg = [(r() - 0.5) * 0.3, (r() - 0.5) * 0.3]; Yp.dort([o2[0] - f[0] * W, o2[1] - f[1] * W, z - 0.03], [o2[0] + f[0] * W, o2[1] + f[1] * W, z - 0.03], [o2[0] + eg[0], o2[1] + eg[1], z + H], [o2[0] + eg[0], o2[1] + eg[1], z + H], [0, 0, 1, 0, 1, 1, 0, 1], c2); } }
    const SA = T_(["#4f6a35", "#62803f", "#40582b", "#77924c"]); for (const [a, b, R, H] of [[-5.9, -2.6, 0.5, 2.1], [-6.4, 0.9, 0.42, 1.8], [-8.2, 2.4, 0.6, 2.4], [-4.2, -7.3, 0.55, 2.2], [15.4, -12.6, 0.5, 1.5], [-13.2, -1.9, 0.75, 3], [-10.4, -7.4, 0.6, 2.3]]) { const c = K(a, b), y = S.h(...c); cubuk(S, "tlAhsap", [...c, y - 0.1], [c[0] + 0.06, c[1], y + H * 0.7], 0.028, renk("#6f5a45"), 5); yaprakYig(S, c, y + H * 0.36, R, H * 0.66, cep ? 170 : 420, SA, r, 0.13); }
  }
  return cevre30(S, o, "ismail-fakirullah");
}
