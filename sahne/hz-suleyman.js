// HZ. SÜLEYMAN VE 27 SAHÂBE TÜRBESİ (Diyarbakır İçkale): Hz. Süleyman Camii'nin batı duvarına bitişik, sivri kemerleri demir parmaklıklı kare bazalt yapı.
// Dayanak: OpenStreetMap sınırı ve cami noktası; Commons'taki 2004-2024 fotoğrafları. Yükseklikler kapıya ve taş sıralarına oranlanan tahminlerdir.
// K(a, b): a doğu, b kuzey, metre; sıfır noktası sahne verisinin merkezi. h: avlu döşemesinden metre. Güneydeki sokak avludan yaklaşık 2 m alçaktır.
import { renk, B } from "./yapi.js";
import { rasgele } from "./dokular.js";
import { cubuk } from "./hudayi.js";
import { yum } from "./bursa-ortak.js";
import { ag, ot } from "./uc-kumbetler-orgu.js";
import { dkit, kar, kF, kN, kapiL, PI2 } from "./ozdemiroglu-ortak.js";
import { dzMalzeme, levhaDoku, R } from "./ozdemiroglu-doku.js";
import { hsIc, hsCanli } from "./hz-suleyman-ic.js";
import { hsCami } from "./hz-suleyman-cami.js";

export const HS = { a0: 14.7, a1: 24.7, b0: -2.4, b1: 8, kt: 0.85, h: 5, ha: [17.3, 21.9], hb: [0.35, 5.15], W: 1.4, H: 1.45, y: 2.55, ka: 16.25, kw: 0.56, gb: 5.25 }; // türbe sınırı, taban, saçak, kemer ortaları, kemer ölçüleri, kapı, iç parmaklık
const ADLAR = ["Süleyman b. Hâlid", "Rıdvan", "Mes'ûd", "Beşir", "Hamza", "Amr", "Şa'be", "Sâbit", "Zeyd", "Zeyd", "Halid", "Halid", "Nu'mân", "Muhammed", "Muhammed", "Abdullah", "Abdullah", "Abdullah", "Hasan", "Hasan", "Ka'b-i Zişan", "Fudayl", "Mâlik", "Fahr", "Ebu'l-Hamd", "Ebu Nasr", "Muğire"]; // kapı yanındaki levhadan okundu
let lv = null;
const levhaCiz = (x, w, h) => { x.fillStyle = "#a08a5e"; x.fillRect(0, 0, w, h); const gr = x.createLinearGradient(0, 0, w, h); gr.addColorStop(0, "rgba(255,240,200,.25)"); gr.addColorStop(0.5, "rgba(60,45,20,.18)"); gr.addColorStop(1, "rgba(255,240,200,.2)"); x.fillStyle = gr; x.fillRect(0, 0, w, h); x.strokeStyle = "#14161c"; x.lineWidth = 6; x.strokeRect(26, 26, w - 52, h - 52); x.fillStyle = "#14161c"; x.textAlign = "center"; x.font = "700 50px Arial, sans-serif"; x.fillText("HAZRETİ SÜLEYMAN CAMİ", w / 2, 96); x.font = "600 30px Arial, sans-serif"; x.fillText("Şehitlikteki kitabede burada medfûn", w / 2, 150); x.fillText("27 sahâbenin isimleri;", w / 2, 188); x.textAlign = "left"; x.font = "600 27px Arial, sans-serif"; ADLAR.forEach((a, i) => x.fillText(`${i + 1} - Hz. ${a} (r.a.)`, 56 + ((i / 9) | 0) * 322, 244 + (i % 9) * 47, 308)); };
// Bu yapının bazaltı fotoğraflarda öteki Diyarbakır türbelerinden daha koyu, derzi açık
const koyu = (P) => { const t = P.tas; P.tas = (M, H, X, o = {}) => t(M, H, X, { ...o, ton: (o.ton ?? 1) * 0.68 }); return P; };
export function hzSuleyman(S) {
  const kay = S.t?.kay || [0, 0], O = [-kay[0], -kay[1]], U = [1, 0], r = rasgele(27), g = S.ham(O[0] + 8, O[1] + 10), P = koyu(dkit(S, { O, U, g, r })), { K, ab, cep, Y, w, dk, DZ, kut, kutK, yan, levha, yuzN, tas, kemer, dose, lokma, konsol, sira } = P, { a0, a1, b0, b1, kt } = HS;
  S.v = { ...S.v, minare: S.v.minare.filter(([x, y]) => { const [a, b] = ab(x, y); return Math.hypot(a - 35.9, b - 18.9) > 12; }), duvar: S.v.duvar.map(([c, H, d]) => { const p = []; for (let i = 0; i < d.length; i += 2) p.push([d[i], d[i + 1]]); const yk = p.map((q) => { const [a, b] = ab(...q); return a > -26 && a < 90 && b > -6 && b < 41; }); return [c, H, d, yk]; }).flatMap(([c, H, d, yk]) => { const o = []; let s = []; for (let i = 0; i < yk.length; i++) { if (yk[i]) { if (s.length > 2) o.push([c, H, s]); s = []; } else s.push(d[i * 2], d[i * 2 + 1]); } if (s.length > 2) o.push([c, H, s]); return o; }) };
  // Zemin: avlu düz; güney sokağı alçak, kuzey sahanlığı yüksek
  const yer = (x, y, h) => {
    const [a, b] = ab(x, y); if (a < -24 || a > 52 || b < -16 || b > 40) return h;
    const kz = yum(21, 22.2, b) * yum(0.6, 2.6, a) * yum(40, 36, a); if (kz > 0) return Math.max(h, g) * (1 - kz) + (g + 4.4) * kz;
    if (a > 2 && a < 40 && b > (a < 14.7 ? 4.2 : 2.6)) return g - 0.06;
    if (b < 4.3 && a > -3) return Math.min(h, g - 0.05 - 2.05 * yum(0, 11, a));
    if (a <= 1.2 && b > 3 && b < 22) { const k = yum(-9, -5, a); return h * (1 - k) + (g + 1.05 - 1.1 * yum(15, 3, b)) * k; } return h;
  };
  const merd = (a, b) => (Math.abs(a - 12.9) < 1.1 && b > -1.6 && b < 3.4 ? g - 2.1 + 2.1 * yum2(-0.9, 2.9, b) : null), yum2 = (p, q, v) => Math.min(1, Math.max(0, (v - p) / (q - p)));
  let kat = g; const serbest = (x, y) => {
    const [a, b] = ab(x, y); kat = S.h(x, y); if (a < -5 || a > 48 || b < -9 || b > 19.5) return;
    const m = merd(a, b); if (m !== null) { kat = m; return Math.abs(a - 12.9) < 0.95; }
    if (Math.abs(b - 16.8) < 0.6 && a > -0.4 && a < 4.2) { kat = g + 1.05 * yum2(3.9, 2.1, a); return true; }
    if (Math.abs(a - HS.ka) < 0.36 && b > 6.6 && b < 9.6) { kat = g + kt * yum2(9.6, 8.5, b); return true; }
    if (a > a0 + 0.95 && a < a1 - 0.6 && b > b0 && b < b1 - 0.85) { kat = g + kt; return b > HS.gb + 0.35; }
    if (a > 13.05 && a < a0 && b > b0 && b < 7.8) { kat = g + kt - 0.05; return a < 14.4 && b > 3.2; } // batıdaki seki
    if (a > a0 - 0.35 && a < a1 && b > b0 - 0.4 && b < b1 + 0.35) return false; if (a > 24.2 || (a > 1.55 && a < 24.2 && b < 3.4 && a < 11.6) || b > 18) return a > 41.5 || b < -6.5 ? undefined : false;
    if (a > 1.6 && a < 24.2 && b > 3.3) { kat = g; return b > 17.6 ? false : Math.hypot(a - 17.4, b - 23.2) > 5.6; } if (a > -1.6 && a < 1.6 && b > 2.6 && b < 19.6) return false;
  };
  const o = {
    g, K, ab, w, P, serbest, yer, get icKat() { return kat; }, T: (a, b) => K(a, b), merkez: K(20, 5), yari: 20, on: [-1, 0], tepe: 9.5, vakit: "ogle", duz: [60, 90], hedefKay: [K(17, 5.4)[0] - K(20, 5)[0], K(17, 5.4)[1] - K(20, 5)[1]], icMerkez: K(19.6, 3),
    dolu: [dk(a0, a1, b0, b1), dk(24.7, 39.5, -4.9, 21.5), dk(-1.4, 1.6, 14.4, 19.4), dk(0.9, 1.5, 3.2, 14.4), dk(1.2, 14.5, 18.4, 20.2), dk(1.2, 11.2, 2.4, 3.2), dk(-8.5, 2.5, 19.6, 30.6), dk(12, 24, 18.4, 28)], engeller: [], sil: (b) => { const [a, q] = ab(...b.m); return a > -10 && a < 44 && q > -8 && q < 33; },
    alan: [["tasZ", dk(1.4, 24.5, 2.6, 18.6)], ["tasZ", dk(-9, 1, 2, 19)], ["cim", dk(3, 40, 24, 34)]], agac: [["cam", ...K(-11.5, 20.5), 1.1], ["cinar", ...K(10.5, 27.5), 0.6], ["cinar", ...K(46.5, 5), 0.7], ["servi", ...K(-12.5, 26), 0.8]],
    yayDar: [-18, 5], bakis: { u: ((p, q) => { const l = Math.hypot(p[0] - q[0], p[1] - q[1]); return [(p[0] - q[0]) / l, (p[1] - q[1]) / l]; })(K(8, 13.6), K(17, 5.4)), e: 0.02, d: 14.5 }, yuru: [...K(8, 11), ...K(11.6, 7)],
    icMalzeme: () => { const M = dzMalzeme(cep); return Object.assign(M, (lv ||= { hsLevha: levhaDoku(1024, 680, levhaCiz) })); }, icCanli: (Z, sahne) => hsCanli(o, S, Z, sahne)
  };
  const wi = (a, b, h) => w(a, b, kt + h);
  const ye = (p, h = 1.65) => [p[0], p[1], S.h(p[0], p[1]) + h]; // göz yerden
  o.ziyaret = () => [
    { yol: [ye(w(-6, 4, 0)), ye(w(3.6, 5.8, 0))], bak: w(19, 5.6, 3.2), ad: "Hz. Süleyman ve 27 sahâbe", yazi: "Diyarbakır'ın fethinde şehit düşen sahâbeler, İçkale'deki Hz. Süleyman Camii'nin yanında yatar. Türbe, caminin batı duvarına bitişik kare bir yapıdır." },
    { yol: [w(9.6, 13.2, 1.8), w(8.8, 5.6, 1.85)], bak: w(15, 3.1, 2.7), ad: "Parmaklıklı kemerler", yazi: "Avluya ve sokağa bakan geniş sivri kemerler demir parmaklıkla kapatılmıştır. Ziyaretçiler parmaklığın önünde durup dua eder." },
    { yol: [w(13.6, 11.2, 1.72), w(17.75, 9.3, 2.0)], bak: w(17.8, 8, 2.06), ad: "Yirmi yedi isim", yazi: "Kapının yanındaki levhada burada yatan 27 sahâbenin adları yazılıdır. İlk sırada Süleyman bin Hâlid vardır. Allah hepsinden razı olsun." },
    { yol: [w(16.25, 10.6, 1.75), w(16.25, 8.4, kt + 1.68), wi(16.3, 6.6, 1.64)], bak: wi(17.6, 3.2, 1.0), ad: "Kabirler", yazi: "İçeride oymalı taş kabirler ve uzun baş taşları vardır. Burada sessizce Fâtiha okunur." },
    { yol: [wi(20.4, 6.2, 1.64)], bak: wi(22.3, 2.2, 1.0), ad: "Oymalı taşlar", yazi: "Fotoğraflarda görülen kabir taşları çiçek ve yazı kabartmalarıyla süslüdür. Kabirlerin yerini ve sayısını fotoğraflardan çıkaramadık, modeldeki dizi temsilîdir." },
    { yol: [wi(16.3, 6.7, 1.64), w(16.25, 10.6, 1.75), w(10.4, 13.8, 1.9)], bak: w(27, 15.2, 6.6), ad: "Cami ve minare", yazi: "Yanındaki cami 1160 yılında Nisanoğlu Ebü'l-Kāsım Ali tarafından yaptırıldı. Türbe ve çeşme, 1631-1633 yıllarında Silahtar Murtaza Paşa zamanında eklendi." }
  ];
  o.insan = () => [[...K(13.6, 7.0), g + kt - 0.05, K(17, 5), "dua", "hanim"], [...K(13.65, 8.0), g + kt - 0.05, K(17, 5.6), "dua", "amca"], [...K(10.7, 7.2), g, K(15, 5), "bagli", "genc"]];
  o.yap = () => { turbe(); hsIc(S, o); hsCami(S, o, r); if (cep) return; for (let i = 0; i < 160; i++) { const p = K(3 + r() * 9, 21 + r() * 3); ot(Y("dzBitki"), [...p, g + 4.4], 0.2 + r() * 0.35, r, [renk("#4f6a2d"), renk("#6b8440")], 5); } };

  function turbe() {
    const { W, H, y, h } = HS, en = 0.3, sr = [...sira(-0.3, y, 0.3), ...sira(y, h, 0.3).slice(1)], sg = [...sira(-3, -0.3, 0.32).slice(0, -1), ...sr];
    const yuz = [[DZ([a0, b1], [a0, b0]), HS.hb.map((b) => (b0 + b1) / 2 - b), sg], [DZ([a0, b0], [a1, b0]), HS.ha.map((a) => a - (a0 + a1) / 2), sg]];
    for (const [M, X, H0] of yuz) { const l = M.l / 2, D = X.flatMap((x) => [{ u0: x - W, u1: x + W, alt: kt + 0.12, ust: () => y }, { u0: x - W - en + 0.06, u1: x + W + en - 0.06, alt: y, ust: kF(W + en - 0.06, H + en - 0.05, y, x) }]); tas(M, H0, [-l, l], { delik: D, kir: 0.2, derz: renk("#a39c90") }); for (const x of X) { kemer(M, { x, W, H, y, en, n: 21, z: 0.006, der: 0.75, alt: kt + 0.12 }); lokma(M, x, kt + 0.12, 2 * W, y + H - kt - 0.12, -0.3, { ust: kF(W, H, y, x), ara: 0.155, q: 0.014 }); kut("dzSilme", M, x, kt + 0.02, 2 * W, 0.1, -0.75, 0.05, R.koyu[2]); } konsol(M, h, -l, l); }
    kut("dzSilme", yuz[1][0], 0, kt - 0.12, a1 - a0, 0.14, -0.2, 0.09, R.baz[3]);
    // kuzey yüz: kemerli kapı, basamaklar, levha
    const M = DZ([a1, b1], [a0, b1]), u = (a) => (a0 + a1) / 2 - a, x = u(HS.ka), k = HS.kw, L = kapiL(x, k, kt, 0.55, kt + 2.15, 16); tas(M, sr, [-M.l / 2, M.l / 2], { kir: 0.2, derz: renk("#a39c90"), delik: [{ u0: x - k, u1: x + k, alt: kt, ust: kF(k, 0.55, kt + 2.15, x) }] }); yan("dzTas", M, L, 0, -0.65, R.koyu[1]); konsol(M, h, -M.l / 2, M.l / 2);
    kut("dzAhsap", M, x - k + 0.04, kt, 0.06, 2.1, -1.2, -0.62, renk("#5a3a22"));
    for (let i = 0; i < 4; i++) kutK("dzSilme", HS.ka, b1 + (4 - i) * 0.17, 0, 1.3, (4 - i) * 0.34, ((i + 1) * kt) / 4, R.baz[(i * 2 + 3) % 7]); // altta en geniş, üstte en dar
    for (const s of [-1, 1]) { const c = HS.ka + s * 0.82; kutK("dzTas", c, b1 + 0.5, 0, 0.32, 1.0, kt + 0.28, R.koyu[2]); ag(Y("dzTas"), (i, j) => { const t = (i / 10) * Math.PI; return w(c + (j ? 0.16 : -0.16), b1 + 1.0 + Math.sin(t) * 0.3, (kt + 0.28) * (1 - i / 10) ** 0.6); }, 10, 1, R.koyu[2], (i, j) => [i * 0.05, j * 0.08]); }
    { const c = u(17.8), Q = P.it(M, c, 0.03); kut("dzPirinc", M, c, 1.85, 0.66, 0.46, 0, 0.028); Y("hsLevha").dort(Q(-0.32, 1.87), Q(0.32, 1.87), Q(0.32, 2.29), Q(-0.32, 2.29), [0, 0, 1, 0, 1, 1, 0, 1], B); }
    // batı sekisi
    { const s0 = 13.05, h2 = kt - 0.05, N = DZ([s0, 7.75], [s0, 3.1]), N2 = DZ([a0, 7.75], [s0, 7.75]), N3 = DZ([s0, 3.1], [a0, 3.1]); for (const Q of [N, N2, N3]) { tas(Q, sira(-0.2, h2 - 0.1, 0.28), [-Q.l / 2, Q.l / 2], { kir: 0.25 }); kut("dzSilme", Q, 0, h2 - 0.105, Q.l + 0.06, 0.1, -0.3, 0.05, R.baz[4]); } dose("dzDoseme", [[s0, 3.1], [a0, 3.1], [a0, 7.75], [s0, 7.75]], h2); for (let i = 0; i < 3; i++) kutK("dzSilme", 13.85, 7.91 + (2 - i) * 0.3, 0, 1.4, 0.32, ((i + 1) * h2) / 4 + 0.05, R.baz[i]); }
    // çatı: açık gri sac kaplı basık piramit, dikişli
    { const e = 0.36, T = [(a0 + a1) / 2, (b0 + b1) / 2, h + 2.55], c4 = [[a0 - e, b0 - e], [a1, b0 - e], [a1, b1 + e], [a0 - e, b1 + e]], sac = renk("#ccd0d2"), y0 = h + 0.14; for (let i = 0; i < 4; i++) { const p = c4[i], q = c4[(i + 1) % 4], n = 9, N = DZ(p, q); for (let j = 0; j < n; j++) { const f = (t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t], A = f(j / n), C = f((j + 1) / n); ag(Y("dzKursun"), (s, t) => { const z = s ? C : A, m = t / 4; return w(z[0] + (T[0] - z[0]) * m, z[1] + (T[1] - z[1]) * m, y0 + (T[2] - y0) * m); }, 1, 4, kar(sac, 0.94 + (j % 3) * 0.03), (s, t) => [j * 0.21 + s * 0.2, t * 0.3]); if (j) cubuk(S, "dzKursun", w(...A, y0 + 0.02), w(...T, 0 + T[2]), 0.022, kar(sac, 0.8), 4); } cubuk(S, "dzKursun", w(...p, y0 + 0.03), w(...T), 0.05, sac, 5); kut("dzKursun", N, 0, h + 0.1, N.l, 0.07, -0.3, 0.03, kar(sac, 0.75)); } P.alem(K(T[0], T[1]), g + T[2] - 0.05, 1.15); }
  }
  return o;
}
