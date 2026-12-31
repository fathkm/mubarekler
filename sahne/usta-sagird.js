// USTA-ŞÂGİRD (ULU) KÜMBETİ (Ahlat, 13. yüzyıl sonu): köşeleri pahlı kare kaide, on iki kenarlı koyu taş kuşak, sekiz bölmeli silindir gövde, mukarnaslı saçak ve dilimli konik külah; altta mezar katı.
// Dayanak: Commons'taki elli iki serbest fotoğraf (Dosseman 2004-2010, Zorka Sojka, CC BY-SA 4.0) ve KÜRE Ansiklopedi (kaide 9 x 9 m, kapı kuzeyde, mezar katı kapısı doğuda). Yükseklikler fotoğraf oranından.
// k: bölmenin yönü, 45 derecelik adım, kuzeyden saat yönüne: 0 kapı, çift sayılar taçkapılı pencere, tekler ince uzun sağır niş. u dışarıdan bakana göre sağa.
import { B } from "./yapi.js";
import { rasgele } from "./dokular.js";
import { cubuk } from "./hudayi.js";
import { yum, kemerN } from "./bursa-ortak.js";
import { tasDuvar, profil, duzM, silM, ag, ot } from "./uc-kumbetler-orgu.js";
import { goz, gozler, kusakYol } from "./hudavend-hatun-oyma.js";
import { takim, kf, sirala } from "./tahir-zuhre-orgu.js";
import { usIc, usCanli } from "./usta-sagird-ic.js";
import { usMalzeme, A, R, SR, SK, KS } from "./usta-sagird-doku.js";

const PI = Math.PI, T12 = Math.tan(PI / 12), L8 = (PI * A.R) / 8, kar = (c, k) => c.map((v) => v * k), H0 = A.YER;
// Taçkapı nişinin mukarnas sıraları: alt kot, yarı en. Kapıda (0) daha geniş
export const MK = (k) => (k ? [[1.86, 0.43], [2.2, 0.4], [2.52, 0.29], [2.82, 0.17], [3.24, 0]] : [[1.66, 0.55], [2.04, 0.47], [2.4, 0.36], [2.74, 0.2], [3.24, 0]]);
export const nis = (k) => { const L = MK(k), n = L.length - 2; return (u) => { const a = Math.min(L[0][1] - 1e-4, Math.abs(u)); let i = 0; while (i < n && a < L[i + 1][1]) i++; const [h0, w0] = L[i], [h1, w1] = L[i + 1], t = (a - w1) / (w0 - w1); return i === n ? h0 + (h1 - h0) * (1 - a / w0) ** 0.62 : h0 + (h1 - h0) * Math.sqrt(Math.max(0, 1 - t ** 2.2)); }; };
for (const q of Object.keys(R)) { const z = ["oyma", "derz"].includes(q) ? [R[q]] : ["tas", "kaide", "pah", "kusak", "duvar"].includes(q) ? R[q] : []; for (const c of z) if (!c.kis) { c[0] *= 0.42; c[1] *= 0.5; c[2] *= 0.62; c.kis = 1; } } // fotoğraftaki koyu kahve taş
export const PEN = (k) => (k ? { w: 0.36, y: 0, u: 1.34 } : { w: 0.41, y: -A.BH, u: 1.5 });

export function ustaSagird(S) {
  const kay = S.t?.kay || [0, 0], C = [-kay[0], -kay[1]], yk = S.ham(...C), g = yk - H0, r = rasgele(1285), cep = !!S.cep;
  const P = (a, b) => [C[0] + a, C[1] + b], W = (a, b, h) => [...P(a, b), yk + h], G = (a, b, h) => [...P(a, b), g + h], ab = (x, y) => [x - C[0], y - C[1]], Q = (a0, a1, b0, b1) => [P(a0, b0), P(a1, b0), P(a1, b1), P(a0, b1)];
  const MR = { b0: A.AB, b1: 5.68, y: 0.78, n: 9, e: 0.36 }, uc = MR.y + MR.n * MR.e, YD = 13.5, KD = 0.85; let kat = yk;
  const serbest = (x, y) => {
    const [a, b] = ab(x, y), q = Math.hypot(a, b); kat = S.h(x, y); if (q < 3.2) { kat = g + A.FI; return true; } if (Math.abs(a) < 0.3 && b > 3 && b < 5.4) { kat = g + (b < 4.6 ? A.FI : -A.BH); return true; }
    if (Math.abs(a) < uc && b > 4.72 && b < MR.b1 - 0.12) { kat = g - A.BH - (Math.abs(a) < MR.y ? 0 : Math.ceil((Math.abs(a) - MR.y) / MR.e) * (A.KH / (MR.n + 1))); return true; }
    if (Math.max(Math.abs(a), Math.abs(b)) < A.AB + 0.4 || (Math.abs(a) < uc && b > 0 && b < MR.b1 + 0.35)) return false; if (a > 0 && a < 7.2 && Math.abs(b) < 1.4) return false;
    if (Math.abs(Math.max(Math.abs(a), Math.abs(b)) - YD) < 0.6 && !(Math.abs(b - 7) < 1.3 && a > 0)) return false; return undefined;
  };
  const o = {
    A, C, g, yk, P, W, G, ab, r, cep, serbest, T: P, get icKat() { return kat; }, icMerkez: C, merkez: C, yari: 8, on: [0, 1], tepe: A.TEP - H0, vakit: "ogle", duz: [20, 44], hedefKay: [0, 0], dolu: [Q(-A.AB, A.AB, -A.AB, MR.b1)], engeller: [], sil: (b) => Math.hypot(b.m[0] - C[0], b.m[1] - C[1]) < 21,
    alan: [["#a8904f", Q(-YD, YD, -YD, YD)]], agac: [], yayDar: [-20, 10], bakis: { u: [Math.sin(-2.36), Math.cos(-2.36)], e: 0.03, d: 17 }, yuru: [...P(3, 11), ...P(0, 7)], icMalzeme: () => usMalzeme(S.cep), icCanli: (K, sahne) => usCanli(o, S, K, sahne)
  };
  const ye = (p, h = 1.65) => [p[0], p[1], S.h(p[0], p[1]) + h]; // göz yerden
  o.ziyaret = () => [
    { yol: [ye(W(16, 24, 0)), ye(W(11.5, 18, 0))], bak: W(0, 0, 8.2), ad: "Usta-Şâgird Kümbeti", yazi: "Ahlat kümbetlerinin en büyüğüdür, bu yüzden Ulu Kümbet diye de anılır. 13. yüzyılın son çeyreğine tarihlenir. Kitabesi olmadığı için kimin yaptırdığı ve içinde kimin yattığı bilinmez." },
    { yol: [ye(W(7.6, 13, 0)), ye(W(2.6, 12, 0))], bak: G(0, 4.4, 1.3), ad: "Kuzeydeki kapı", yazi: "Ziyaret katına iki yandan çıkan taş merdivenle ulaşılır. Kapıyı kat kat bezeme kuşakları çevirir; içteki nişi mukarnas örter." },
    { yol: [ye(W(1.4, 12.6, 0)), ye(W(-1.6, 10.6, 0))], bak: G(0, 4.3, 2.35), ad: "Taşa işlenen bezeme", yazi: "Çerçevenin dış kuşağında yıldızlar, geniş kuşağında kıvrık dallar ve rûmîler işlidir. Nişin üstündeki ince silme sivri bir kemer çizer." },
    { yol: [G(0, 5.3, 1.25), G(0, 4.2, 1.2), G(0.1, 2.6, 1.3), G(0.4, 1.2, 1.35)], bak: G(-0.1, -3.4, 1.9), ad: "Ziyaret katı", yazi: "İçerisi yuvarlak, sade bir odadır. Güney penceresini iki sıra zencirek çerçeveler, üstünde küçük bir mukarnas vardır. Yukarıda taş kubbeyi açık renkli bir halka dolanır." },
    { yol: [G(0.2, 2.2, 1.35), G(0, 4.4, 1.25), G(1.2, 6.6, 1.2), W(8.6, 8.8, 2), W(11.2, 0, 1.8), W(7.7, 0, 1.6)], bak: W(4.5, 0, 0.9), ad: "Mezar katının kapısı", yazi: "Asıl kabirler alttaki kattadır; kapısı doğu cephesindedir. Gerçekte bu katın zemini avludan bir metre kadar aşağıdadır, modelde avlu hizasında gösterildi." },
    { yol: [W(5.4, 0, 1.2), W(4.2, 0, 1.15), W(2.7, 0.3, 1.5)], bak: W(-2.6, -0.5, 0.75), ad: "Kabirler", yazi: "Kare mezar odasını dört yandan yükselen taş tonoz örter. Üstleri açık, sade taş kabirlerde kimlerin yattığı bilinmiyor. Burada sessizce Fâtiha okunur." },
    { yol: [W(3.4, 0.1, 1.4), W(5.6, 0, 1.3), W(8.6, 0, 1.6), W(11.4, -4.6, 1.8), ye(W(8.6, -11.4, 0))], bak: G(0.6, -0.8, 5.4), ad: "Yazı kuşağı ve külah", yazi: "Saçağın altındaki beyaz taş kuşakta Âyetü'l-kürsî'nin yazılı olduğu kaynaklarda belirtilir. Fotoğraflardan bütünüyle okuyamadığımız için modelde yerine dal bezemesi kondu. Külahı sıra sıra taş dilimler örter." }
  ];
  o.insan = () => [[...P(2.2, 10.6), S.h(...P(2.2, 10.6)), P(0, 4), "dua", "hanim"], [...P(-3.4, 9.4), S.h(...P(-3.4, 9.4)), P(0, 4), "bagli", cep ? "ceketli" : "amca"]];
  o.yap = () => { kaide(); merdiven(); mezarKapisi(); bant12(); govde(); for (let k = 0; k < 8; k++) (k % 2 ? sagir : tac)(k, YZ(k)); kusaklar(); kulah(); usIc(S, o); avlu(); };
  const T = takim(S, "us", { r, L: R.tas, dz: R.derz }), { Y, sec, pano, yanlar, kutu } = T, YZ = (k) => silM(C, (k * PI) / 4, A.R, g), D12 = (k, d = 0) => duzM(C, (k * PI) / 6, A.AB + d, g);
  const V12 = (k, h) => { const q = ((k + 0.5) * PI) / 6, e = A.AB / Math.cos(PI / 12); return [...P(Math.sin(q) * e, Math.cos(q) * e), g + h]; }; // on iki kenarın köşesi: k ile k+1 arası
  const oyu = (u, h) => kar(R.oyma, 0.94 + 0.08 * Math.sin(h * 2.3 + u * 3.1));

  /* ================= Kaide ================= */
  // Üç noktadan düzlem: üst kenar p-q yatay, alt uç z. s: üst kenardan aşağı yüzey boyunca
  function kaide() {
    const n = 9, HT = -A.BH, leke = (u, h, k) => (0.9 + 0.13 * Math.sin(u * 1.1 + k * 2.1) * Math.sin(h * 1.7 + k)) * (0.86 + 0.14 * yum(H0 - 0.1, H0 + 0.6, h));
    for (let k = 0; k < 4; k++) {
      const M = duzM(C, (k * PI) / 2, A.AB, g), e = (h) => A.AB * T12 + ((HT - h) / A.KH) * (A.AB - A.AB * T12), sl = k === 2 || k === 3 ? [{ u0: -0.12, u1: 0.12, alt: -2.35, ust: () => -1.86 }] : k === 1 ? [{ u0: -0.42, u1: 0.42, alt: H0 - 1, ust: (u) => H0 + 1.74 + 0.2 * Math.sqrt(Math.max(0, 1 - (u / 0.42) ** 2)) }] : [];
      tasDuvar(Y("Kaide"), M, [H0 - 1.2, ...sirala(H0, HT, A.KH / n)], (h) => (h < H0 ? [-A.AB, A.AB] : [-e(h), e(h)]), { r, en: [0.45, 1.05], g: 0.005, dd: 0.014, delik: sl, derz: kar(R.derz, 0.85), kal: () => (r() - 0.5) * 0.012, renk: (j, z, u, h) => kar(sec(R.kaide, z), (0.94 + z() * 0.12) * leke(u, h, k)) });
      if (sl.length && k > 1) { const L = [[-0.12, -2.35], [-0.12, -1.86], [0.12, -1.86], [0.12, -2.35]]; yanlar("usKaide", M, [...L, L[0]], 0, -0.5, kar(R.kaide[3], 0.5)); kutu("usKara", M, 0, -2.4, 0.3, 0.6, -0.5, -0.48); // üstünde kemer içinde gülçe
        const K = [[-0.2, -1.8], [-0.2, -1.5], ...kemerN(0.2, 0.2, -1.5, 12), [0.2, -1.5], [0.2, -1.8]]; profil(Y("Duz"), M, K.reverse(), [[0, 0, 0.6], [0.004, 0.022, 0.95], [0.03, 0.022, 1.05], [0.034, 0, 0.6]], kar(R.kaide[2], 0.95)); gulce(M, 0, -1.56, 0.15, 0, kar(R.kaide[4], 0.95)); }
    }
    // köşe pahları: sivri ucu aşağıda, ortası hafif kırık iki üçgen
    for (let k = 0; k < 4; k++) { const f = (k * PI) / 2 + PI / 4, z = [...P(Math.sign(Math.sin(f)) * A.AB, Math.sign(Math.cos(f)) * A.AB), g + H0], v = [V12(3 * k, HT), V12(3 * k + 1, HT), V12(3 * k + 2, HT)];
      for (const [p, q, t] of [[v[1], v[0], 0], [v[2], v[1], 1]]) { // dışarıdan bakana göre soldan sağa p-q
        const l = Math.hypot(q[0] - p[0], q[1] - p[1]), d = [(q[0] - p[0]) / l, (q[1] - p[1]) / l], uz = (z[0] - p[0]) * d[0] + (z[1] - p[1]) * d[1], ayak = [p[0] + d[0] * uz, p[1] + d[1] * uz], iz = [z[0] - ayak[0], z[1] - ayak[1]], nl = Math.hypot(...iz), egim = [iz[0] / A.KH, iz[1] / A.KH], cs = Math.hypot(nl, A.KH), nn = [(iz[0] / nl) * (A.KH / cs), (iz[1] / nl) * (A.KH / cs), nl / cs];
        const M = (u, h, w = 0) => { const s = HT - h; return [p[0] + d[0] * u + egim[0] * s + nn[0] * w, p[1] + d[1] * u + egim[1] * s + nn[1] * w, g + h + nn[2] * w]; };
        tasDuvar(Y("Kaide"), M, sirala(H0, HT, A.KH / n), (h) => { const s = (HT - h) / A.KH; return [uz * s, l + (uz - l) * s]; }, { r, en: [0.4, 0.8], g: 0.005, dd: 0.013, derz: kar(R.derz, 0.9), kal: () => (r() - 0.5) * 0.01, renk: (j, y, u, h) => { const c = kar(sec(R.pah, y), 0.88 + y() * 0.2), q = Math.max(0, Math.sin(u * 3.1 + k * 1.7 + t) * Math.sin(h * 2.6 + k)); return c.map((w, i) => w * (1 - q * [0.02, 0.05, 0.22][i])); } });
      } }
  }
  // Yuvarlak kabartma: panonun (a, b) gözünden
  function gulce(M, x, h, q, goz4, c, d = 0.004) { const uo = 0.25 + 0.5 * (goz4 % 2), vo = goz4 < 2 ? 0.75 : 0.25, n = cep ? 20 : 32; ag(Y("Pano"), (i, j) => { const f = (i / n) * 2 * PI, w = (q * j) / 4; return M(x + w * Math.cos(f), h + w * Math.sin(f), d + 0.03 * Math.sqrt(Math.max(0, 1 - (j / 4) ** 4))); }, n, 4, c, (i, j) => { const f = (i / n) * 2 * PI, w = (0.243 * j) / 4; return [uo + w * Math.cos(f), vo + w * Math.sin(f)]; }); }
  /* ================= Merdiven: ortada sahanlık, iki yana inen kollar ================= */
  function merdiven() {
    const dh = A.KH / (MR.n + 1), M = (u, h, d = 0) => G(-u, MR.b1 + d, h), ust = (i) => -A.BH - i * dh, sn = (i) => MR.y + i * MR.e, c = () => kar(sec(R.kaide), 0.86 + r() * 0.18);
    tasDuvar(Y("Kaide"), M, [H0 - 0.8, ...Array.from({ length: MR.n + 1 }, (_, i) => ust(MR.n - i))], (h) => { const i = Math.min(MR.n, Math.max(0, Math.floor((-A.BH - h) / dh))); return [-sn(i), sn(i)]; }, { r, en: [0.4, 0.8], g: 0.005, dd: 0.013, derz: kar(R.derz, 0.85), renk: (j, z, u, h) => kar(sec(R.kaide, z), (0.84 + z() * 0.2) * (0.88 + 0.12 * yum(H0, H0 + 0.7, h))) });
    const dort = (a0, a1, h) => { const m = Math.max(1, Math.round((a1 - a0) / 0.8)); for (let i = 0; i < m; i++) for (const [b0, b1] of [[A.AB - 0.05, 5.1], [5.1, MR.b1 + 0.02]]) { const p = a0 + ((a1 - a0) * i) / m, q = a0 + ((a1 - a0) * (i + 1)) / m; Y("Kaide").dort(G(p + 0.004, b0, h), G(q - 0.004, b0, h), G(q - 0.004, b1, h), G(p + 0.004, b1, h), [p / 4, b0 / 4, q / 4, b0 / 4, q / 4, b1 / 4, p / 4, b1 / 4], kar(c(), 1.05)); } };
    dort(-MR.y, MR.y, -A.BH); for (const s of [-1, 1]) for (let i = 0; i <= MR.n; i++) { const a = s * sn(i), h1 = ust(i), h0 = i === MR.n ? H0 - 0.5 : ust(i + 1); if (i < MR.n) dort(Math.min(s * sn(i), s * sn(i + 1)), Math.max(s * sn(i), s * sn(i + 1)), h0); const p = [G(a, A.AB, h0), G(a, MR.b1, h0), G(a, MR.b1, h1), G(a, A.AB, h1)]; Y("Kaide").dort(...(s > 0 ? p : [p[1], p[0], p[3], p[2]]), [0, h0 / 4, 0.28, h0 / 4, 0.28, h1 / 4, 0, h1 / 4], kar(c(), 0.8)); }
  }
  /* ================= Mezar katının kapısı (doğu) ================= */
  function mezarKapisi() {
    const M = duzM(C, PI / 2, A.AB, g), y = H0, L = [[-0.42, y], [-0.42, y + 1.74], ...Array.from({ length: 11 }, (_, i) => { const u = -0.42 + 0.084 * i; return [u, y + 1.74 + 0.2 * Math.sqrt(Math.max(0, 1 - (u / 0.42) ** 2))]; }), [0.42, y + 1.74], [0.42, y]]; yanlar("usKaide", M, L.slice().reverse(), 0, -1.17, kar(R.kaide[3], 0.62)); kutu("usKaide", M, 0, y - 0.3, 0.84, 0.33, -1.17, 0.02, kar(R.kaide[2], 0.8));
    for (const s of [-1, 1]) { kutu("usKaide", M, s * 0.8, y - 0.4, 0.34, 0.85, 0, 2.1, kar(R.kaide[s > 0 ? 0 : 5], 0.92)); kutu("usKaide", M, s * 0.8, y + 0.45, 0.44, 0.1, 0, 2.18, kar(R.kaide[4], 1)); } Y("Kaide").duz([[1.0, 0], [2, 0]].length ? [G(4.4, -0.63, 0), G(6.7, -0.63, 0), G(6.7, 0.63, 0), G(4.4, 0.63, 0)].map((q) => q.slice(0, 2)) : [], null, yk + 0.035, kar(R.kaide[1], 0.85));
  }
  /* ================= Koyu taş kuşak ================= */
  function bant12() {
    for (let k = 0; k < 12; k++) { const M = D12(k), e = A.AB * T12, kp = k === 0, par = kp ? [[-e, -0.55], [0.55, e]] : [[-e, e]], c = (u) => kar(sec(R.kusak), 1.05 + 0.12 * Math.sin(u * 2 + k));
      for (const [p, q] of par) { kusakYol(Y("Kusak"), M, [[p, -A.BH + 0.02], [q, -A.BH + 0.02]], 0.35, 0.012, SK.hasir, KS, c, { s0: k * 0.41 }); // burma halat: köşede gönyeli
        const m = cep ? 6 : 10; ag(Y("Kusak"), (i, j) => { const f = -PI / 2 + (PI * i) / 6, d = 0.012 + 0.055 * Math.cos(f), t = j / m, w = (z) => (Math.abs(z) > e - 0.01 ? Math.sign(z) * (A.AB + d) * T12 : z); return M(w(p) + (w(q) - w(p)) * t, -0.045 + 0.055 * Math.sin(f), d); }, 6, m, kar(R.kusak[1], 1.12), (i, j) => [(SK.halat + 0.03 + 0.94 * (i / 6)) / KS, (j / m) * ((q - p) / 0.7)]); kutu("usDuz", M, (p + q) / 2, -A.BH - 0.005, q - p, 0.03, -0.02, 0.014, R.kusak[2]); }
      // üst yüz: kuşaktan gövdeye eğimli pah
      const a = V12(k + 11, 0), b = V12(k, 0), az = (k * PI) / 6, y = (z) => silM(C, 0, A.R - 0.02, g)(-A.R * 0.9955 * z, 0.035); for (let i = 0; i < 4; i++) { const ky = 0.5 - 0.55 / (2 * e), t0 = kp ? [0, ky / 2, 1 - ky, 1 - ky / 2][i] : i / 4, t1 = kp ? [ky / 2, ky, 1 - ky / 2, 1][i] : (i + 1) / 4, l = (t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, g + 0.002]; Y("Duz").dort(l(t1), l(t0), y(az - PI / 12 + (PI / 6) * t0), y(az - PI / 12 + (PI / 6) * t1), [0, 0, 0.15, 0, 0.15, 0.05, 0, 0.05], kar(R.kusak[3], 1.05)); } }
  }
  /* ================= Gövde ================= */
  const SG = { w: 0.27, y: 0.03, s: 3.72, H: 0.3 };
  function govde() {
    const H = [0, ...sirala(0, A.ZB, 0.4).slice(1)], kir = (k, u, h) => (1 - 0.1 * Math.exp(-h / 0.4)) * (0.97 + 0.05 * Math.sin(u * 1.7 + k * 2.3) * Math.sin(h * 1.2 + k)) * (1 - 0.08 * Math.max(0, Math.sin(u * 5.3 + k * 1.1)) * yum(3, 5.6, h));
    for (let k = 0; k < 8; k++) { const dl = k % 2 ? [{ u0: -SG.w, u1: SG.w, alt: SG.y, ust: kf(SG.w, SG.H, SG.s) }] : [{ u0: -MK(k)[0][1], u1: MK(k)[0][1], alt: -1, ust: nis(k) }]; tasDuvar(Y("Tas"), YZ(k), H, () => [-L8, L8], { r, en: [0.42, 0.8], g: 0.0035, dd: 0.01, derz: R.derz, delik: dl, kal: () => (r() - 0.5) * 0.006, renk: (j, z, u, h) => { const c = kar(sec(R.tas, z), (0.96 + z() * 0.08) * kir(k, u, h)); return z() < 0.04 ? kar(c, 0.86) : c; } });
      // bölmelerin arasındaki dikey zencirek (yalnız sağ kenarda çizilir; komşu bölme ötekini tamamlar)
      const M = silM(C, (k * PI) / 4 - PI / 8, A.R, g); kusakYol(Y("Serit"), M, [[0.105, 0.36], [0.105, A.ZB - 0.02]], 0.21, 0.016, SR.zincir, KS, oyu, { s0: k * 0.3 }); for (const s of [-1, 1]) profil(Y("Duz"), M, s > 0 ? [[0.165, 0.06], [0.165, A.ZB - 0.02]] : [[-0.165, A.ZB - 0.02], [-0.165, 0.06]], RL, oyu(k, s));
      // dipteki düğüm
      for (const s of [-1, 1]) cubukM(M, Array.from({ length: 11 }, (_, i) => { const t = i / 10; return [s * (0.12 - 0.24 * t + 0.05 * Math.sin(t * PI * 2)), 0.35 - 0.27 * t]; }), 0.018, 0.02, oyu(k, 1)); kutu("usDuz", M, 0, 0.03, 0.38, 0.045, 0, 0.03, oyu(k, 2));
      kemerler(k, YZ(k)); }
  }
  const RL = [[-0.03, 0.004, 0.32], [0, 0.004, 0.42], [0.006, 0.05, 0.62], [0.02, 0.064, 1.14], [0.038, 0.05, 1], [0.044, 0.004, 0.5], [0.07, 0.004, 0.32]]; // derin gölgeli silme
  const cubukM = (M, L, q, d, c, ad = "usDuz") => { for (let i = 1; i < L.length; i++) cubuk(S, ad, M(...L[i - 1], d), M(...L[i], d), q, c, 5); };
  // Her bölmenin üstünde yan yana iki kemer; aralarında zencirekli sarkıt
  function kemerler(k, M) {
    const c = oyu(k, 4), y0 = 4.62, w = L8 - 0.165, x = (w + 0.14) / 2, q = (w - 0.14) / 2; for (const s of [-1, 1]) { const N = 28, Z = Array.from({ length: N + 1 }, (_, i) => { const f = (PI * i) / N; return [s * x + q * Math.cos(f), 5.0 + 0.5 * Math.sin(f)]; }); profil(Y("Duz"), M, [...Z], RL, c); gulce(M, s * x, 5.07, 0.17, (k + (s > 0 ? 1 : 0)) % 2, c); kutu("usDuz", M, s * x, 5.49, 0.11, 0.07, 0, 0.04, c); }
    // sarkıt: ucu dilimli
    kusakYol(Y("Serit"), M, [[0.1, 4.82], [0.1, A.ZB - 0.02]], 0.2, 0.016, SR.zincir, KS, oyu, { s0: 0.2 }); profil(Y("Duz"), M, [[0.14, A.ZB - 0.02], [0.14, 5.0], [0.15, 4.86], [0.17, 4.8], [0.1, 4.78], [0.05, 4.73], [0, y0 + 0.02], [-0.05, 4.73], [-0.1, 4.78], [-0.17, 4.8], [-0.15, 4.86], [-0.14, 5.0], [-0.14, A.ZB - 0.02]].reverse(), RL, c);
  }
  // Tek numaralı bölme: üçgen kesitli, uzun ve ince niş
  function sagir(k, M) {
    const { w, y, s, H } = SG, D = -0.24, dH = sirala(y, s, 0.41), kd = kf(w, H, s); for (const e of [-1, 1]) { const n = (u, h, d = 0) => M(e * u, h, D * (1 - u / w) + d); for (let j = 0; j + 1 < dH.length; j++) { const p = [[0, dH[j] + 0.004], [w, dH[j] + 0.004], [w, dH[j + 1] - 0.004], [0, dH[j + 1] - 0.004]].map((q) => n(...q)), t = r(); Y("Tas").dort(...(e > 0 ? p : [p[1], p[0], p[3], p[2]]), [t, 0, t + 0.09, 0, t + 0.09, 0.1, t, 0.1], kar(sec(R.tas), 0.88 + r() * 0.12)); Y("Duz").dort(...[[0, dH[j + 1] - 0.006], [w, dH[j + 1] - 0.006], [w, dH[j + 1] + 0.006], [0, dH[j + 1] + 0.006]].map((q) => n(...q, -0.004)), [0, 0, 0.1, 0, 0.1, 0.01, 0, 0.01], R.derz); } }
    ag(Y("Duz"), (i, j) => { const u = -w + (2 * w * i) / 16, t = j / 5, d = D * (1 - Math.abs(u) / w); return M(u * (1 - t * 0), s + (kd(u) - s) * t, d * (1 - t ** 1.6)); }, 16, 5, (i, j) => kar(R.tas[2], 0.62 + 0.3 * (j / 5))); Y("Duz").dort(M(-w, y, 0), M(w, y, 0), M(0, y, D), M(0, y, D), [0, 0, 0.1, 0, 0.05, 0.05, 0.05, 0.05], R.tas[1]);
    // çevresinde iki dar kuşak: burma ve ince geçme
    const yol = (q) => [[w + q, y], [w + q, s], ...kemerN(w + q, H + q * 1.05, s, 26).reverse().slice(1, -1), [-w - q, s], [-w - q, y]]; kusakYol(Y("Serit"), M, yol(0.115), 0.085, 0.012, SR.burma, KS, oyu); kusakYol(Y("Kusak"), M, yol(0.235), 0.095, 0.012, SK.geo, KS, oyu); for (const q of [0.025, 0.14, 0.262]) profil(Y("Duz"), M, yol(q), RL.map(([e, d, t]) => [e * 0.7, d, t]), oyu(k, 1));
  }
  // Çift numaralı bölme: iç içe üç kuşaklı çerçeve, mukarnaslı niş, pencere ya da kapı
  function tac(k, M) {
    const W1 = MK(k)[0][1], yol = (x, y, b = 0.03) => [[x, b], [x, y], [-x, y], [-x, b]], sl = (x, y, m = 1) => profil(Y("Duz"), M, yol(x, y), RL.map(([e, d, t]) => [e * m, d, t]), oyu(k, 2)), geo4 = (x, y, en, ad, sr) => kusakYol(Y(ad), M, yol(x, y), en, 0.013, sr, KS, oyu);
    geo4(1.055, 4.56, 0.13, "Kusak", SK.geo); geo4(0.86, 4.3, 0.13, "Serit", SR.yildiz); geo4(0.715, 4.13, k ? 0.17 : 0.15, "Serit", SR.rumi); sl(1.085, 4.59); sl(0.915, 4.36, 1.2); sl(0.735, 4.155, 0.7); sl(k ? 0.555 : 0.572, 3.985, 0.6);
    if (k) { const K = [[-0.24, 3.5], [0.24, 3.5], [0.24, 3.96], [-0.24, 3.96]]; pano("usDuz", M, K, 0.006, R.yazi); gulce(M, 0, 3.73, 0.21, 3, R.yazi, 0.008); }
    // nişi izleyen sivri silme ve yan sütunceler
    profil(Y("Duz"), M, [[W1 + 0.02, 2.5], ...kemerN(W1 + 0.02, 0.92, 2.5, 26).reverse().slice(1, -1), [-W1 - 0.02, 2.5]], [[0, 0, 0.6], [0.002, 0.012, 1.05], [0.02, 0.012, 1], [0.022, 0, 0.6]], oyu(k, 3)); for (const s of [-1, 1]) ag(Y("Serit"), (i, j) => { const f = (i / 8) * PI; return M(s * (W1 - 0.028) - 0.04 * Math.cos(f), 0.02 + (1.64 * j) / 4, 0.0 + 0.04 * Math.sin(f)); }, 8, 4, oyu(k, 1), (i, j) => [(SR.burma + 0.05 + 0.9 * (i / 8)) / KS, j * 0.35]);
    // niş yanları ve arka duvar
    const ND = -0.48, p = PEN(k), m0 = R.tas[1], alt = k ? 0 : -A.BH; for (const e of [-1, 1]) tasDuvar(Y("Tas"), (u, h, d = 0) => M(e * (W1 - d), h, -u), sirala(alt, MK(k)[0][0], 0.4), () => [0, -ND], { r, en: [0.24, 0.5], g: 0.0035, dd: 0.009, derz: R.derz, renk: (j, z) => kar(sec(R.tas, z), 0.72 + z() * 0.12) });
    tasDuvar(Y("Tas"), (u, h, d = 0) => M(u, h, d + ND), [alt, ...sirala(alt, MK(k)[0][0], 0.42).slice(1)], () => [-W1, W1], { r, en: [0.3, 0.6], g: 0.0035, dd: 0.009, derz: R.derz, delik: [{ u0: -p.w, u1: p.w, alt: p.y - 1, ust: () => p.u }], renk: (j, z) => kar(sec(R.tas, z), 0.78 + z() * 0.12) });
    kusakYol(Y(k ? "Serit" : "Kusak"), (u, h, d = 0) => M(u, h, d + ND), k ? [[-W1, 1.38], [W1, 1.38]] : [[-W1, 1.54], [W1, 1.54]], k ? 0.44 : 0.11, 0.014, k ? SR.yildiz : SK.dal, KS, (u, h) => kar(oyu(u, h), 0.86)); Y("Kaide").dort(M(-W1, alt + 0.012, 0.02), M(W1, alt + 0.012, 0.02), M(W1, alt + 0.012, ND - 0.42), M(-W1, alt + 0.012, ND - 0.42), [0, 0, 0.3, 0, 0.3, 0.2, 0, 0.2], R.kaide[1]);
    { const L = [[-p.w, alt], [-p.w, p.u], [p.w, p.u], [p.w, alt]]; yanlar("usTas", M, k ? L : L.slice().reverse(), ND, ND - (k ? 0.18 : 0.42), kar(R.tas[3], 0.55)); }
    // mukarnas sıraları
    const L = MK(k), DP = [-0.45, -0.34, -0.22, -0.12, -0.02], SY = k ? [4, 3, 3, 1] : [4, 5, 3, 1], pl = (d, w) => (u) => d * Math.sqrt(Math.max(0.03, 1 - 0.92 * Math.min(1, (u / w) ** 2))) - 0.008; Y("Tas").dort(M(-W1, L[0][0], 0), M(W1, L[0][0], 0), M(W1, L[0][0], ND), M(-W1, L[0][0], ND), [0, 0, 0.3, 0, 0.3, 0.12, 0, 0.12], kar(m0, 0.42));
    for (let i = 0; i < 4; i++) { const [h0, w] = L[i], h1 = L[i + 1][0], c = SY[i]; for (let q = 0; q < c; q++) goz(ag, Y("Duz"), M, -w + (2 * w * q) / c, -w + (2 * w * (q + 1)) / c, h0, i === 3 ? h1 - 0.05 : h1 + 0.01, pl(DP[i], w), pl(DP[i + 1], w), kar(m0, 0.86 + ((q * 3 + i) % 4) * 0.05), { n: cep ? 8 : 12, m: cep ? 6 : 10, ek: 0.045, w: 0.92, dilim: i % 2 ? 3 : 0 });
      if (i) for (let q = 1; q < c; q++) { const u = -w + (2 * w * q) / c, z = pl(DP[i], w)(u) + 0.01, s = 0.035; for (const [x0, x1, t] of [[-s, 0, 0.8], [0, s, 1.02]]) Y("Duz").dort(M(u, h0 - 0.1, z), M(u, h0 - 0.1, z), M(u + x1, h0 + 0.08, z + (x1 ? 0 : 0.04)), M(u + x0, h0 + 0.08, z + (x0 ? 0 : 0.04)), [0, 0, 0, 0, 0.03, 0.04, 0, 0.04], kar(m0, t * 0.62)); } }
    const NY = Array.from({ length: 121 }, (_, i) => { const u = -W1 + (2 * W1 * i) / 120; return [u, nis(k)(u)]; }); yanlar("usTas", M, NY, 0.002, -0.05, kar(R.tas[3], 0.7));
    // doğrama
    const F = (u, h, d = 0) => M(u, h, d + ND - (k ? 0.1 : 0.3)); if (k) { pano("usCam", F, [[-p.w, 0], [p.w, 0], [p.w, p.u], [-p.w, p.u]], -0.05); for (const u of [-p.w + 0.03, 0, p.w - 0.03]) kutu("usAhsap", F, u, 0, 0.06, p.u, -0.05, 0, [0.3, 0.16, 0.1]); for (const h of [0, 0.42, p.u - 0.06]) kutu("usAhsap", F, 0, h, 2 * p.w, 0.06, -0.05, 0, [0.3, 0.16, 0.1]); const Z = (u, h, d = 0) => M(u, h, d + ND - 0.06), dm = [0.035, 0.034, 0.036]; for (let i = 0; i <= 5; i++) { const u = -p.w + 0.02 + ((2 * p.w - 0.04) * i) / 5; cubuk(S, "usDemir", Z(u, 0), Z(u, p.u), 0.012, dm, 5); } for (let j = 0; j <= 9; j++) { const h = 0.03 + (1.28 * j) / 9; cubuk(S, "usDemir", Z(-p.w, h), Z(p.w, h), 0.012, dm, 5); if (!cep) for (let i = 1; i < 5; i++) kutu("usDemir", Z, -p.w + 0.02 + ((2 * p.w - 0.04) * i) / 5, h - 0.019, 0.038, 0.038, -0.02, 0.02, dm); } }
    else { // demir kapı: içeri açık kanat, üstü parmaklıklı
      const c = [0.075, 0.056, 0.044], y = -A.BH; for (const s of [-1, 1]) kutu("usDemir", F, s * (p.w - 0.025), y, 0.05, p.u - y, -0.05, 0.02, c); kutu("usDemir", F, 0, p.u - 0.05, 2 * p.w, 0.05, -0.05, 0.02, c); const K = (u, h, d = 0) => F(-p.w + 0.06 + d, h, -0.05 - u); for (const [h0, h1] of [[0, 0.62], [0.66, 1.22]]) kutu("usDemir", K, 0.38, y + h0 + 0.03, 0.74, h1 - h0, 0, 0.02, kar(c, 1.15)); for (const h of [0, 0.63, 1.24, 1.86]) kutu("usDemir", K, 0.38, y + h, 0.76, 0.045, -0.01, 0.03, c); for (let i = 0; i < 7; i++) cubuk(S, "usDemir", K(0.03 + i * 0.117, y + 1.26, 0.01), K(0.03 + i * 0.117, y + 1.88, 0.01), 0.012, c, 5); }
  }
  /* ================= Kuşaklar, mukarnas, saçak ================= */
  function kusaklar() {
    const tam = 2 * PI * A.R, n = 48; const M = silM(C, 0, A.R, g), ol = Array.from({ length: n + 1 }, (_, i) => (tam * i) / n), cev = (h0, en, d, ad, s, c, s0 = 0) => { for (let i = 0; i < n; i++) kusakYol(Y(ad), M, [[ol[i], h0], [ol[i + 1], h0]], en, d, s, KS, c, { s0: s0 + (tam * i) / n / en / 4 }); }, RG = (h0, h1, d0, d1, c, j = 1) => { for (let i = 0; i < n * 2; i++) { const a = (tam * i) / n / 2, b = (tam * (i + 1)) / n / 2; Y("Duz").dort(M(a, h0, d0), M(b, h0, d0), M(b, h1, d1), M(a, h1, d1), [a / 4, h0 / 4, b / 4, h0 / 4, b / 4, h1 / 4, a / 4, h1 / 4], kar(c, j)); } }, ro = (h, d, q, c) => { const m = 6, z = (i) => [h + q * Math.sin(-PI / 2 + (PI * i) / m), d + q * Math.cos(-PI / 2 + (PI * i) / m)]; for (let i = 0; i < m; i++) { const [a, x] = z(i), [b, y] = z(i + 1); RG(a, b, x, y, c, 0.65 + 0.4 * (i / m)); } };
    const ty = R.tas[2]; ro(A.ZB, 0, 0.022, ty); cev(A.ZB + 0.03, 0.27, 0.016, "Serit", SR.zincir, oyu); ro(A.GEO - 0.01, 0.01, 0.024, ty); RG(A.GEO, A.GEO + 0.32, 0.012, 0.03, ty, 0.6); cev(A.GEO + 0.02, 0.3, 0.03, "Kusak", SK.geo, (u, h) => kar(oyu(u, h), 0.86)); ro(A.YZ - 0.005, 0.03, 0.018, ty); cev(A.YZ + 0.02, 0.33, 0.045, "Kusak", SK.dal, (u) => kar(R.yazi, 0.94 + 0.06 * Math.sin(u * 1.3))); RG(A.YZ - 0.01, A.YZ + 0.02, 0.03, 0.045, R.yazi, 0.7); ro(A.MK - 0.012, 0.045, 0.018, R.yazi);
    // mukarnaslı saçak: güneybatıda dikdörtgen açıklık
    const N = 96, en = tam / N, ac = (i) => { const a = ((-(i + 0.5) * en) / A.R / PI) * 180, z = ((a % 360) + 360) % 360; return Math.abs(z - 228) < 3.9; }, rows = [[A.MK, A.MK + 0.33, 0.05, 0.13], [A.MK + 0.33, A.MK + 0.72, 0.13, 0.22], [A.MK + 0.72, A.MK + 1.08, 0.2, 0.27]];
    rows.forEach(([h0, h1, a, b], j) => { for (let i = 0; i < N; i++) { if (ac(i) && j < 2) continue; const u = (i + (j === 1 ? 0.5 : 0)) * en; if (j === 1 && ac(i + 0.5)) continue; const c = kar(sec(R.tas), 0.95 + r() * 0.1); goz(ag, Y("Duz"), M, u, u + en, h0, h1, j ? a : a, b, c, { n: cep ? 6 : 8, m: cep ? 4 : 7, ek: j === 2 ? 0.05 : 0.07, w: j === 2 ? 0.55 : 0.94, dilim: j === 1 ? 3 : 0, tepe: 0.96, yay: j === 2 ? 0.55 : 0.3 });
        if (j === 0 && i % 2 && !cep) { const q = 8, w = en * 0.36; for (let s = 0; s < q; s++) { const x0 = -w + (2 * w * s) / q, x1 = -w + (2 * w * (s + 1)) / q, t = (x) => h0 + 0.05 + 0.2 * Math.sqrt(Math.max(0.1, 1 - (x / w) ** 2)); Y("Pano").dort(M(u + en / 2 + x0, h0 + 0.02, a - 0.012), M(u + en / 2 + x1, h0 + 0.02, a - 0.012), M(u + en / 2 + x1, t(x1), a + 0.01), M(u + en / 2 + x0, t(x0), a + 0.01), [0.02 + (0.46 * s) / q, 0.02, 0.02 + (0.46 * (s + 1)) / q, 0.02, 0.02 + (0.46 * (s + 1)) / q, 0.46, 0.02 + (0.46 * s) / q, 0.46], kar(c, 0.9)); } } } });
    { const z = ((-228 * PI) / 180) * A.R, h0 = A.MK + 0.02, h1 = A.MK + 0.7, w = 0.3; yanlar("usTas", M, [[z - w, h0], [z - w, h1], [z + w, h1], [z + w, h0], [z - w, h0]], 0.2, -0.6, kar(R.tas[3], 0.55)); pano("usKara", M, [[z - w, h0], [z + w, h0], [z + w, h1], [z - w, h1]], -0.55); }
    const t = A.MK + 1.08; ro(t + 0.012, 0.26, 0.016, ty); RG(t + 0.02, t + 0.13, 0.265, 0.27, ty, 0.98); ro(t + 0.14, 0.26, 0.018, ty); RG(t + 0.15, A.KOR, 0.27, A.SR - A.R, ty, 0.55);
  }
  /* ================= Külah: kemer uçlu dilim sıraları ================= */
  function kulah() {
    const TR = [[0, 0.105, 36, 0], [0.105, 0.205, 36, 1], [0.205, 0.3, 36, 1], [0.3, 0.385, 32, 1], [0.385, 0.465, 28, 1], [0.465, 0.55, 24, 1], [0.55, 0.735, 20, 2], [0.735, 0.83, 14, 1], [0.83, 1, 9, 3]], Lk = Math.hypot(A.SR, A.KUL), nn = [A.KUL / Lk, A.SR / Lk], M = (f, t, d = 0) => { const q = Math.max(0.004, A.SR * (1 - t) + nn[0] * d); return [C[0] + Math.sin(-f) * q, C[1] + Math.cos(-f) * q, g + A.KOR + A.KUL * t + nn[1] * d]; };
    TR.forEach(([t0, t1, n, tip], j) => { for (let i = 0; i < n; i++) { const f0 = ((i + (j % 2) * 0.5) / n) * 2 * PI, f1 = f0 + (2 * PI) / n, u = tip / 4 + 0.004, w = 0.242, yo = 0.5 + 0.5 * Math.sin(f0 * 2 + j * 1.3) * Math.sin(f0 * 3.7 + j), lk = j > 7 ? 0 : j === 6 ? 0 : 0.8 * yo ** 1.6, ta = sec(j === 6 ? R.beyaz : j > 6 ? R.ust : R.kulah), c = kar(ta.map((v, q) => v + ([0.66, 0.61, 0.49][q] - v) * lk), 1.06 + r() * 0.16), m = cep ? 1 : 3; for (let s = 0; s < m; s++) { const a = f0 + ((f1 - f0) * s) / m, b = f0 + ((f1 - f0) * (s + 1)) / m, x0 = u + (w * s) / m, x1 = u + (w * (s + 1)) / m; Y("Kulah").dort(M(a, t0, 0.05), M(b, t0, 0.05), M(b, t1 + 0.004, 0.012), M(a, t1 + 0.004, 0.012), [x0, 0.01, x1, 0.01, x1, 0.99, x0, 0.99], c); Y("Duz").dort(M(a, t0, -0.02), M(b, t0, -0.02), M(b, t0, 0.05), M(a, t0, 0.05), [0, 0, 0.1, 0, 0.1, 0.02, 0, 0.02], kar(c, 0.5)); } } });
    // saçak dudağı
    for (let i = 0; i < 96; i++) { const f0 = (i / 96) * 2 * PI, f1 = ((i + 1) / 96) * 2 * PI, e = (f, q, h) => [C[0] + Math.sin(-f) * q, C[1] + Math.cos(-f) * q, g + h]; Y("Duz").dort(e(f0, A.SR - 0.02, A.KOR - 0.09), e(f1, A.SR - 0.02, A.KOR - 0.09), e(f1, A.SR + 0.05, A.KOR + 0.03), e(f0, A.SR + 0.05, A.KOR + 0.03), [0, 0, 0.08, 0, 0.08, 0.03, 0, 0.03], kar(R.kulah[1], 0.8)); Y("Duz").dort(e(f0, A.R + 0.2, A.KOR - 0.08), e(f1, A.R + 0.2, A.KOR - 0.08), e(f1, A.SR - 0.02, A.KOR - 0.09), e(f0, A.SR - 0.02, A.KOR - 0.09), [0, 0, 0.08, 0, 0.08, 0.05, 0, 0.05], kar(R.kulah[1], 0.5)); }
    S.torna("usDuz", C, [[0.13, g + A.TEP - 0.16], [0.1, g + A.TEP - 0.03], [0.05, g + A.TEP + 0.06], [0.004, g + A.TEP + 0.1]], 10, R.beyaz[0]);
  }
  /* ================= Avlu: alçak taş duvar, kuru ot ================= */
  function avlu() {
    // fotoğraftaki kuru ot örtüsü: araziyi izleyen ince zemin
    { const a = cep ? 4.4 : 2.2, V = (x, y) => { const p = P(x, y); return [...p, S.h(...p) + 0.03]; }, t = (x, y) => { const k = 0.95 + 0.06 * Math.sin(x * 0.7 + Math.sin(y * 0.5) * 2) + 0.04 * Math.sin(y * 0.9); return [0.33 * k, 0.29 * k, 0.15 * k]; }, n = Math.round((2 * YD - 0.4) / a), w = (2 * YD - 0.4) / n, z = (i) => -YD + 0.2 + i * w; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const x = z(i), y = z(j); if (Math.max(Math.abs(x + w / 2), Math.abs(y + w / 2)) < A.AB - w) continue; S.b("duz").dort(V(x, y), V(x + w, y), V(x + w, y + w), V(x, y + w), [0, 0, 1, 0, 1, 1, 0, 1], t(x, y)); } }
    const q = YD; for (let k = 0; k < 4; k++) { const n = 14; for (let i = 0; i < n; i++) { const u0 = -q + (2 * q * i) / n, u1 = -q + (2 * q * (i + 1)) / n, um = (u0 + u1) / 2, f = (k * PI) / 2, d = [Math.sin(f), Math.cos(f)], t = [-d[1], d[0]], c = [C[0] + d[0] * q + t[0] * um, C[1] + d[1] * q + t[1] * um]; if (k === 1 && Math.abs(c[1] - C[1] - 7) < 1) continue; const y = Math.min(S.h(...c), S.h(c[0] + d[0], c[1] + d[1])), y1 = S.h(...c) + 0.92;
          for (const e of [1, -1]) { const M = e > 0 ? duzM(C, f, q + 0.22, y1) : (u, h, z = 0) => duzM(C, f, q - 0.22, y1)(-u, h, -z), a = e > 0 ? u0 : -u1, b = e > 0 ? u1 : -u0; tasDuvar(Y("Kaide"), M, [y - y1 - 0.5, -0.64, -0.31, 0], () => [a, b], { r, en: [0.45, 0.8], g: 0.005, dd: 0.012, derz: kar(R.derz, 0.8), renk: (j, z) => kar(sec(R.duvar, z), 0.86 + z() * 0.22) }); } S.kutu("usKaide", c, t, y1, u1 - u0 + 0.01, 0.6, 0.14, kar(sec(R.duvar), 1.08)); } }
    for (const [e, f] of [[1, 1], [1, -1], [-1, -1], [-1, 1]]) { const c = P(e * q, f * q), y = S.h(...c); S.kutu("usKaide", c, [1, 0], y - 0.6, 0.62, 0.62, 1.68, R.duvar[0]); S.kutu("usKaide", c, [1, 0], y + 1.08, 0.72, 0.72, 0.12, R.duvar[2]); }
    const K = ["#c2aa78", "#b39a62", "#a89355", "#cdb98a", "#8f8a4c"].map((c) => [1, 3, 5].map((i) => (parseInt(c.slice(i, i + 2), 16) / 255) ** 2.2)); for (let i = 0; i < (cep ? 260 : 1100); i++) { const kn = r() < 0.4, a = (r() * 2 - 1) * (kn ? A.AB + 0.6 : YD - 0.5), b = (r() * 2 - 1) * (kn ? A.AB + 0.6 : YD - 0.5); if (Math.max(Math.abs(a), Math.abs(b)) < A.AB + 0.06 || (Math.abs(a) < uc && b > 0 && b < MR.b1 + 0.05) || (a > 0 && a < 7.4 && Math.abs(b) < 1.2)) continue; const p = P(a, b); ot(Y("Ot"), [...p, S.h(...p)], 0.08 + r() * 0.14, r, K, 4); }
  }
  void B; void gozler; return o;
}
