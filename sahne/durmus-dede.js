// DURMUŞ DEDE KABRİ (Rumelihisarı, Aşiyan Mezarlığı'nın sahil girişi): istinat duvarı önünde sıra mermer kabirler; ortada Durmuş Dede'nin beyitli taşı.
// Dayanak: Commons'taki tek serbest fotoğraf (kamera, duvar, dört taş ve çerçeveler ondan çözüldü).
// Yazılar: duvar levhası ile Durmuş Dede'nin taşının okunan satırları yazıldı; öteki taşların satırları yerine sade dal var.
// Tahminler: nokta eski türbenin yerini gösterir, kabrin yeri yaklaşıktır; yön kıbleye göredir. Üst set, sağdaki duvarların devamı ve komşu kabirler yaklaşıktır.
// Yerel eksen (M): soldaki komşu kabrin arka sol köşesi (0, 0); u sağa, d taşlara bakana doğru.
import { rasgele, tuval } from "./dokular.js";
import { cubuk } from "./hudayi.js";
import { takim } from "./tahir-zuhre-orgu.js";
import { ayikla, T_ } from "./fatma-hanim-ortak.js";
import { kar, PI, aralikAc, levhaM } from "./cimcime-ortak.js";
import { soMalzeme } from "./surici-orgu.js";
import { mermerM, yerM } from "./pasa-ortak.js";
import { yonV } from "./dort-turbe-ortak.js";
import { ot } from "./uc-kumbetler-orgu.js";
import { Mt } from "./bursevi-hayrani-doku.js";
import { cali } from "./vezir-ortak.js";
import { cepheM, sarmal } from "./bulut-k-ortak.js";
import { mezarTakim } from "./bulut-k-mezar.js";
import { sokakK, agacKoy } from "./cevre-k.js";

const AZ = 62, KU = 1.93, KD = 1.0, H = 0.295, DD = -0.35, CZ = 1.15; // yön; Durmuş Dede kabrinin ortası; çerçeve üstü; duvar yüzü ve silmesi
const isit = (Q, k) => Q.map((c) => [c[0] * k, c[1] * k, c[2] * k]);
const R = { mer: isit(T_(["#c6c9ca", "#babdbe", "#d2d5d5"]), 1.2), ust: isit(T_(["#8c8d8f"]), 1.05)[0], duvar: isit(T_(["#a0a3a7", "#94979b", "#acafb3"]), 1.15), nis: T_(["#7a7873"])[0], eski: isit(T_(["#a59c8c"]), 1.1)[0], ak: isit(T_(["#ebeae6"]), 1.25)[0], pembe: isit(T_(["#b79a92"]), 1.1)[0], yes: T_(["#1f5a3c"])[0], sukul: T_(["#4a6a42", "#587a4c", "#38543a", "#73935e"]), parlak: T_(["#6f9a3c", "#82aa4a", "#5b8433"]), govde: T_(["#5a4c40"])[0], koyuY: T_(["#46603a", "#557045", "#384f2e"]), mor: T_(["#4a3a72", "#5d4a8a"]) };
/* ---------- Kaplamalar ---------- */
const zemin = (x, w, h, renk, tohum) => { const r = rasgele(tohum); x.fillStyle = renk; x.fillRect(0, 0, w, h); for (let i = 0; i < 46; i++) { const X = r() * w, q = x.createLinearGradient(0, 0, 0, h), e = 0.05 + r() * 0.1; q.addColorStop(0, `rgba(${r() < 0.6 ? "84,84,78" : "238,238,232"},${e})`); q.addColorStop(1, "rgba(120,118,110,0)"); x.fillStyle = q; x.fillRect(X, 0, 8 + r() * 46, h); } };
const yaz = (x, t, X, y, b, e, k = "#33322f") => { x.save(); x.font = `700 ${b}px "Arial Narrow", Arial, sans-serif`; x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = k; x.translate(X, y); x.scale(e / x.measureText(t).width, 1); x.fillText(t, 0, 0); x.restore(); };
const dal = (x, X0, X1, y, q, k = "rgba(58,56,52,.8)") => { const n = Math.max(1, Math.round((X1 - X0) / (q * 1.8))), s = (X1 - X0) / n; x.strokeStyle = x.fillStyle = k; x.lineWidth = Math.max(4, q * 0.09); x.lineCap = "round"; x.beginPath(); for (let i = 0; i <= n * 12; i++) x[i ? "lineTo" : "moveTo"](X0 + (s * i) / 12, y + Math.sin((i / 12) * PI) * q * 0.32); x.stroke(); for (let i = 0; i < n; i++) { const e = i % 2 ? 1 : -1, X = X0 + s * (i + 0.5); x.beginPath(); sarmal(X, y, q * 0.28, e * 1.57, 1, e, 22).forEach((p, j) => (j ? x.lineTo(...p) : x.moveTo(...p))); x.stroke(); } };
// Taş yüzü: orta pano (w x h m); satirlar: [metin | null, y oranı, boy oranı, en oranı]
const tasT = (S, tohum) => { const w = 900, h = 1300, [c, x] = tuval(w, h); zemin(x, w, h, "#c4c2bb", tohum); for (const [t, y, b, e] of S) t ? yaz(x, t, w / 2, y * h, b * h, e * w) : dal(x, w * (0.5 - e / 2), w * (0.5 + e / 2), y * h, b * h); return c; };
const levhaT = () => { const w = 1000, h = 1000, [c, x] = tuval(w, h); zemin(x, w, h, "#b9b7b1", 1616); [["DURMUŞ DEDE", 0.15, 92, 0.62], ["HAZRETLERİ", 0.27, 92, 0.52], ["DURMUŞ DEDE DERGÂHI", 0.375, 62, 0.72], ["AHFADINDAN", 0.47, 62, 0.36], ["ÖKER EREMCAN VE", 0.59, 88, 0.72], ["ÖNEY AİLESİ", 0.71, 88, 0.52]].forEach(([t, y, b, e]) => yaz(x, t, 480, y * h, b, e * w, "#232220")); return c; };
const toprakT = () => { const [c, x] = tuval(1024), r = rasgele(1612); x.fillStyle = "#6b6056"; x.fillRect(0, 0, 1024, 1024); for (let i = 0; i < 9000; i++) { const g = r(); x.fillStyle = g < 0.5 ? "rgba(70,54,38,.35)" : g < 0.8 ? "rgba(146,134,118,.35)" : g < 0.93 ? "rgba(200,190,172,.5)" : "rgba(120,130,60,.35)"; x.beginPath(); x.ellipse(r() * 1024, r() * 1024, 2 + r() * 8, 1 + r() * 5, r() * 3, 0, 7); x.fill(); } return c; };
const malz = (cep) => soMalzeme("dde", cep, 1612, (Y) => ({ ddeMermer: mermerM(Y, 1612, "#dcdad4", 0.5), ddeGri: mermerM(Y, 1613, "#c4c1ba", 0.35), ddeLevha: levhaM(levhaT(), cep, { roughness: 0.6 }), ddeYazi1: levhaM(tasT([[null, 0.27, 0.1, 0.74], ["BU HİSARIN", 0.4, 0.075, 0.52], ["KUTBU OLMUŞ", 0.52, 0.075, 0.66], ["HAZRETİ DURMUŞ DEDE", 0.64, 0.08, 0.9]], 1), cep, { roughness: 0.65 }), ddeYazi2: levhaM(tasT([[null, 0.3, 0.12, 0.72], [null, 0.44, 0.08, 0.6], [null, 0.57, 0.12, 0.76], [null, 0.7, 0.08, 0.56]], 2), cep, { roughness: 0.65 }), ddeToprak: yerM(Y, toprakT()), ddeOt: Mt({ roughness: 0.75 }), ddeBoya: Mt({ roughness: 0.5, metalness: 0.2 }) }));

export function durmusDede(S) {
  const nd = yonV(AZ), nu = [-nd[1], nd[0]], O = [-KU * nu[0] - KD * nd[0], -KU * nu[1] - KD * nd[1]], cep = !!S.cep, r = rasgele(1612), g = S.ham(0, 0), M = cepheM(O, AZ, g), Q = M.q, Wp = (u, d, h) => M(u, h, d), dikMi = () => globalThis.innerWidth < globalThis.innerHeight * 0.8;
  const yer = (x, y, h) => { const [u, d] = M.ters(x, y), arka = d < DD - 0.2, e = Math.hypot(Math.max(0, -5 - u, u - 9), Math.max(0, arka ? -3.2 - d : 0, d - 5.5)), q = Math.min(1, e / 6), z = g - 0.02 + (arka ? 1.0 * Math.min(1, (DD - 0.2 - d) / 0.35) : 0); return z + (h - z) * q * q * (3 - 2 * q); };
  const o = {
    C: Q(KU, KD), g, W: (x, y, h) => [x, y, g + h], F: 0, T: (x, y) => [x, y], merkez: Q(1.9, 0.6), yari: 3, on: yonV(AZ + 24), tepe: 1.4, vakit: "sabah", hedefKay: [0, 0], engeller: [], insanOto: 0, icKat: g + 0.6, icMalzeme: () => malz(cep), yama: { m: Q(2, 1), y: 12 }, yayDar: [-9, 7], yer,
    serbest: (x, y) => { const [u, d] = M.ters(x, y); if (u > -3 && u < 9 && d > -3 && d < 2.2) return false; return undefined; }, dolu: [[Q(-0.1, 2.15), Q(8.6, 2.15), Q(8.6, -0.5), Q(-0.1, -0.5)]], sil: () => false, alan: [["mezarlik", [Q(-6, -4), Q(9, -4), Q(9, 6), Q(-6, 6)]]],
    agac: [["servi", ...Q(-3.5, -6), 1.1], ["servi", ...Q(4, -7.5), 1.2], ["cam", ...Q(8.5, -7), 1]], yuru: [...Q(0.6, 4.6), ...Q(1.2, 3.2)]
  };
  o.bakisSec = () => { const k = dikMi(); o.bakis = { u: yonV(AZ + 24), e: k ? 0.3 : 0.26, d: k ? 6 : 4.6 }; }; o.bakisSec();
  o.ziyaret = () => [
    { yol: [Wp(-0.4, 5.2, 1.65), Wp(0.5, 3.4, 1.62)], bak: M(1.95, 0.5, 0.2), ad: "Durmuş Dede’nin kabri", yazi: "Tekke ile ahşap türbe, 1938’den sonra sahil yolu genişletilirken yıkıldı. Bugün Aşiyan Mezarlığı’nın sahil girişinde bu kabir vardır. Kabir fotoğrafa göre çizildi; mezarlık içindeki yeri yaklaşıktır." },
    { yol: [Wp(1.6, 3.0, 1.55), Wp(1.85, 1.75, 1.7)], bak: M(1.94, 0.62, -0.05), ad: "Baş taşı", yazi: "Taşta, eski türbenin duvarında da yazılı olan beytin ikinci mısraı okunur: “Bu hisarın kutbu olmuş, hazret-i Durmuş Dede”. İlk satır okunamadığı için yerine sade dal çizildi." },
    { yol: [Wp(3.0, 3.0, 1.55), Wp(2.75, 1.9, 1.7)], bak: M(2.75, 0.85, DD), ad: "Duvardaki levha", yazi: "Akkirmanlı Durmuş Dede, Rumelihisarı’ndaki tekkede yirmi yıl kadar yaşadı; gemiciler sefere çıkmadan önce ona danışırdı. Çevredeki kabirler dergâhın ailesindendir. Burada bir Fâtiha okunur." }
  ];
  o.insan = () => [];
  const T = takim(S, "dde", { r, L: R.mer, dz: R.mer[0] }), { Y, pano, yanlar } = T, Z = mezarTakim(S, "dde", M, { r });
  // Mermer çerçeve: gri kapak, açık yan yüz, ortası etli yapraklı bitki
  const cerceve = (u0, u1, d0, d1, i0, i1, f, sik = 1) => {
    Z.kesit("Mermer", u0 + 0.03, u1 - 0.03, d0 + 0.02, d1 - 0.03, [[0, -0.3], [0, H - 0.05]], R.mer[0], 1.4); const kp = (a, b, c, d) => Z.blok("Gri", a, b, c, d, H - 0.05, H, R.ust, 1.3); kp(u0, i0, d0, d1); kp(i1, u1, d0, d1); kp(i0 + 0.004, i1 - 0.004, f, d1); kp(i0 + 0.004, i1 - 0.004, d0, 0.08); Z.ust("Toprak", i0, i1, 0.08, f, H - 0.03, [0.7, 0.6, 0.5], 0.8);
    const F = Y("Ot"), n = Math.round((cep ? 360 : 1400) * (i1 - i0) * (f - 0.08) * sik); for (let i = 0; i < n; i++) { const u = i0 + 0.02 + r() * (i1 - i0 - 0.02), d = 0.1 + r() * (f - 0.12), k = 0.8 + 0.3 * Math.sin(u * 9 + d * 5), c = Z.sec(R.sukul); for (let j = 0; j < 4; j++) { const a = r() * 6.28, l = (0.09 + r() * 0.075) * k, w = 0.0085 + r() * 0.004, e = 0.12 + r() * 0.5, x = Math.cos(a), y = Math.sin(a), P = (s, q, z) => M(u + x * s - y * q, H - 0.03 + z, d + y * s + x * q), t = kar(c, 0.75 + r() * 0.5), b = kar(c, 0.45); F.dort(P(0, -w, 0), P(0, w, 0), P(l * e * 0.5, w * 1.25, l * 0.6), P(l * e * 0.5, -w * 1.25, l * 0.6), [0, 0, 1, 0, 1, 1, 0, 1], b); F.dort(P(l * e * 0.5, -w * 1.25, l * 0.6), P(l * e * 0.5, w * 1.25, l * 0.6), P(l * e, w * 0.25, l), P(l * e, -w * 0.25, l), [0, 0, 1, 0, 1, 1, 0, 1], t); } }
  };
  // Dalgalı tepeli taş: ortada pano, iki yanda üç bölümlü kademeli yan parça
  const tas = (l, w, b, t, e, kap) => {
    const N = (s, h, k = 0) => M(l + w / 2 + s, h, e + k), yw = w * 0.13, m = w / 2 - yw, y0 = H - 0.02, yb = H + b, yt = H + t, L = [[m, y0], [m, yb + 0.03]], om = yb + (yt - yb) * 0.55; for (let i = 0; i <= 5; i++) { const a = (i / 5) * PI * 0.5; L.push([m - 0.02 - (m * 0.26) * (1 - Math.cos(a)), yb + 0.03 + (om - yb - 0.03) * Math.sin(a)]); } const x0 = L[L.length - 1][0]; L.push([x0 - 0.012, om + 0.012]); for (let i = 1; i <= 8; i++) { const q = i / 8; L.push([(x0 - 0.012) * (1 - q), om + 0.012 + (yt - om - 0.012) * (q < 0.5 ? 2 * q * q * 0.75 : 0.375 + (q - 0.5) * 1.25)]); } const P = [...L, ...L.slice(0, -1).reverse().map(([a, h]) => [-a, h])], H0 = yt - y0;
    pano(kap, N, P, 0.035, [1.1, 1.1, 1.1], (s, h) => [s / (2 * m) + 0.5, (h - y0) / H0]); pano("ddeMermer", (s, h, k = 0) => N(-s, h, -k), P, 0.035, R.mer[0]); yanlar("ddeMermer", N, [...P, P[0]], 0.035, -0.035, R.mer[2]);
    for (const s of [1, -1]) { const h1 = (yb - y0) / 3, X = [[0, 0.0], [h1 * 0.55, 0.012], [h1, 0], [h1 * 1.5, 0.004], [h1 * 2, 0], [h1 * 3, 0]]; for (let i = 1; i < X.length; i++) { const [a, p] = X[i - 1], [c, q] = X[i], u0 = l + w / 2 + s * (m - 0.004), dis = (x) => l + w / 2 + s * (w / 2 - x), K = Z.sec(R.mer), V = (u, h, d) => M(u, h, e + d), on = 0.055, ar = -0.05, f = (A) => (s > 0 ? A : [A[1], A[0], A[3], A[2]]), D = (A, k) => Y("Mermer").dort(...f(A), [0, a, 0.1, a, 0.1, c, 0, c], kar(K, k)), g1 = 0.004; D([V(u0, y0 + a + g1, on), V(dis(p), y0 + a + g1, on), V(dis(q), y0 + c, on), V(u0, y0 + c, on)], 1); D([V(dis(p), y0 + a + g1, on), V(dis(p), y0 + a + g1, ar), V(dis(q), y0 + c, ar), V(dis(q), y0 + c, on)], 1); D([V(u0, y0 + a + g1, ar), V(u0, y0 + a + g1, on), V(u0, y0 + c, on), V(u0, y0 + c, ar)], 0.9); D([V(dis(p), y0 + a + g1, ar), V(u0, y0 + a + g1, ar), V(u0, y0 + c, ar), V(dis(q), y0 + c, ar)], 0.85); if (i === X.length - 1) D([V(u0, y0 + c, on), V(dis(q), y0 + c, on), V(dis(q), y0 + c, ar), V(u0, y0 + c, ar)], 1.05); } }
  };
  function kabirler() {
    cerceve(0, 1.193, -0.06, 2.022, 0.196, 0.985, 1.828); cerceve(1.332, 2.5, -0.06, 2.066, 1.53, 2.3, 1.87); cerceve(2.62, 3.68, -0.06, 2.066, 2.76, 3.54, 1.9); cerceve(3.72, 4.86, -0.06, 2.066, 3.88, 4.7, 1.9);
    tas(0.199, 0.72, 0.369, 0.545, -0.02, "ddeYazi2"); tas(1.552, 0.764, 0.369, 0.545, -0.05, "ddeYazi1"); tas(2.702, 0.764, 0.369, 0.545, -0.05, "ddeYazi2"); tas(3.759, 0.764, 0.369, 0.545, -0.05, "ddeYazi2");
    // Kavuklu küçük taş, yanında açık yeşil filizler, kabir üstündeki mermer parçalar
    { const N = (s, h, k = 0) => M(1.085 + s, h, -0.17 + k), P = [[-0.085, 0.1], [0.085, 0.1], [0.085, 0.53], [0.04, 0.575], [-0.04, 0.575], [-0.085, 0.53]]; pano("ddeGri", N, P, 0.035, R.eski); pano("ddeGri", (s, h, k = 0) => N(-s, h, -k), P, 0.035, R.eski); yanlar("ddeGri", N, [...P, P[0]], 0.035, -0.035, kar(R.eski, 1.1)); Z.sil("Gri", 1.085, -0.17, [[0.035, 0.57], [0.035, 0.6], [0.062, 0.615], [0.08, 0.645], [0.084, 0.675], [0.076, 0.705], [0.05, 0.728], [0.003, 0.735]], kar(R.eski, 1.15), 22); }
    for (const [u, d, h] of [[1.3, -0.12, 0.3], [2.42, 0.35, 0.36], [3.5, 0.3, 0.36], [3.9, 0.5, 0.36], [2.55, 0.75, 0.36]]) cali(S, "dde", Q(u, d), g + h - 0.02, { R: 0.13, H: 0.13, n: cep ? 40 : 110, L: R.parlak, r, boy: 0.035, ic: kar(R.parlak[2], 0.6) });
    for (const [u, d, a, b, h] of [[2.12, 0.3, 0.075, 0.06, 0.13], [2.24, 0.36, 0.08, 0.06, 0.09], [2.28, 0.62, 0.1, 0.05, 0.06], [2.98, 0.42, 0.13, 0.05, 0.06]]) Z.sil("Mermer", u, d, [[a, H - 0.02], [a * 1.05, H + h * 0.35], [a * 0.8, H + h * 0.75], [b * 0.5, H + h], [0.003, H + h * 1.03]], R.mer[2], 9);
  }
  function duvar() {
    // Ön yüz: koyu niş, yazılı levha, dik mermer plakalar, silme
    const V = (u, h, k = 0) => M(u, h, DD + k), pl = (ad, u0, u1, h0, h1, k, c) => Y(ad).dort(V(u0, h0, k), V(u1, h0, k), V(u1, h1, k), V(u0, h1, k), ad === "Levha" ? [0, 0, 1, 0, 1, 1, 0, 1] : [u0 / 1.4, h0 / 1.4, u1 / 1.4, h0 / 1.4, u1 / 1.4, h1 / 1.4, u0 / 1.4, h1 / 1.4], c);
    Z.blok("Gri", -4.2, 6.6, DD - 0.22, DD - 0.01, -0.3, CZ, kar(R.duvar[1], 0.9), 1.4); pl("Gri", 1.24, 2.29, 0.62, CZ - 0.02, 0.0, R.nis); pl("Gri", 1.24, 2.29, 0, 0.585, 0.03, R.duvar[0]); Z.blok("Mermer", 1.24, 2.29, DD - 0.01, DD + 0.045, 0.585, 0.62, R.ak, 1.2); Z.blok("Mermer", 1.1, 1.24, DD - 0.01, DD + 0.06, 0, CZ, R.duvar[2], 1.2); Z.blok("Gri", 2.29, 2.335, DD - 0.01, DD + 0.04, 0, CZ, kar(R.duvar[1], 0.7), 1.2);
    pl("Gri", 2.335, 3.17, 0, 0.33, 0.035, R.duvar[0]); pl("Levha", 2.335, 3.17, 0.33, CZ, 0.035, [1.12, 1.12, 1.12]); let u = 3.176; for (const w of [0.44, 0.4, 0.42, 0.5]) { pl("Gri", u, u + w - 0.006, 0, CZ, 0.035, Z.sec(R.duvar)); u += w; }
    u = -4.2; for (const w of [0.9, 0.86, 0.9, 0.88, 0.9, 0.86]) { const e = Math.min(1.1, u + w); if (e > u + 0.02) pl("Gri", u, e - 0.006, 0, 0.86, 0.035, Z.sec(R.duvar)); u += w; } Z.blok("Gri", -4.2, 1.1, DD - 0.1, DD + 0.1, 0.86, 0.91, R.ust, 1.3); Z.blok("Mermer", -4.2, 1.1, DD - 0.22, DD - 0.06, 0.91, 1.12, R.duvar[2], 1.3); Z.blok("Gri", -4.2, 1.14, DD - 0.6, DD - 0.02, 1.12, 1.17, R.ust, 1.3);
    Z.blok("Gri", 1.08, 5.0, DD - 0.24, DD + 0.11, CZ, CZ + 0.045, R.ust, 1.3); Z.blok("Mermer", 1.08, 5.0, DD - 0.2, DD + 0.06, CZ + 0.045, CZ + 0.075, R.duvar[0], 1.3);
    // Sağdaki çıkıntı duvarı ve ak çiçeklik
    Z.blok("Mermer", 4.96, 5.12, DD - 0.2, 0.05, -0.3, 1.13, R.ak, 1.3); Z.blok("Gri", 5.12, 6.7, DD - 0.2, 0.03, -0.3, 1.12, R.duvar[1], 1.4); Z.blok("Mermer", 6.7, 9, DD - 0.2, DD, -0.3, 1.2, R.ak, 1.4);
    { const a = 6.6, b = 8.9, d0 = -0.35, d1 = 1.6; Z.blok("Mermer", a, b, d0, d1, -0.3, 0.52, R.ak, 1.4); Z.blok("Mermer", a, b, d0, d1, 0.525, 0.585, R.pembe, 1.4); Z.blok("Mermer", a - 0.05, b + 0.05, d0, d1 + 0.05, 0.585, 0.66, R.ak, 1.4); Z.blok("Mermer", a - 0.03, b + 0.03, d0, d1 + 0.03, 0.66, 0.7, R.ak, 1.4); Z.ust("Toprak", a + 0.1, b - 0.1, d0, d1 - 0.1, 0.705, [0.6, 0.55, 0.45], 0.9); for (let i = 0; i < (cep ? 160 : 600); i++) ot(Y("Ot"), M(a + 0.12 + r() * (b - a - 0.24), 0.7, d0 + 0.15 + r() * (d1 - d0 - 0.3)), 0.05 + r() * 0.05, r, r() < 0.25 ? R.mor : R.sukul, 5); }
    // Üst set: kademeli mermer kabirler ve yeşil tel örgü
    for (const [a, b, h, d] of [[-4, 0.1, 1.42, -0.95], [0.25, 0.95, 1.32, -0.85], [1.2, 4.9, 1.24, -0.9]]) { Z.blok("Mermer", a, b, d - 1.3, d, 0.9, h - 0.05, R.duvar[2], 1.4); Z.blok("Gri", a - 0.03, b + 0.03, d - 1.33, d + 0.03, h - 0.05, h, R.ust, 1.4); } Z.blok("Mermer", 0.98, 1.12, DD - 0.45, DD - 0.12, 1.1, 1.42, R.mer[2], 1.2);
    { const N = (s, h) => M(1.05 + s, h, -0.72), y0 = 1.17, y1 = 2.0, c = R.yes; for (let s = 0; s <= 6; s += 2) cubuk(S, "ddeBoya", N(s, y0), N(s, y1 + 0.06), 0.022, c, 8); for (let h = y0 + 0.05; h <= y1; h += 0.1) cubuk(S, "ddeBoya", N(0, h), N(6, h), 0.0032, c, 4); for (let s = 0.05; s < 6; s += cep ? 0.1 : 0.05) cubuk(S, "ddeBoya", N(s, y0 + 0.03), N(s, y1), 0.0026, c, 3); }
  }
  function cevre() {
    Z.ust("Toprak", -4.6, 8.8, DD, 5.4, 0.004, [1, 0.97, 0.92], 1.6); // çakıllı toprak
    { const h = 0.24; Z.blok("Gri", -1.45, -0.42, 0.0, 2.05, -0.2, h, kar(R.ust, 0.72), 1.3); Z.blok("Gri", -1.5, -0.38, -0.05, 2.1, h, h + 0.04, kar(R.ust, 0.72), 1.3); }
    for (const [u, tip] of [[-2.9, 0], [-4.3, 1]]) Z.komsu(u, 1.0, { tip, h: 0.32, tas: 0.8, en: 0.95, boy: 2.0, c: Z.sec(R.mer), ot: R.sukul }); for (const [u, d] of [[-2.6, -2.4], [3.0, -2.8], [6.4, -2.4]]) Z.agacG(u, d, 1.0, { q: 0.07, boy: 3.4, c: R.govde, yap: R.koyuY, alt: 0.3, kac: 9, dag: 0.9, yb: 0.06, ic: 0.7 });
    for (let i = 0; i < (cep ? 60 : 260); i++) { const u = -4.4 + r() * 13, d = 2.2 + r() * 3; ot(Y("Ot"), M(u, 0, d), 0.03 + r() * 0.05, r, R.parlak, 4); }
    for (let i = 0; i < (cep ? 120 : 420); i++) { const u = -4.4 + r() * 13, d = 2.12 + r() * 3.1, a = r() * 6.28, q = 0.025 + r() * 0.025, x = Math.cos(a) * q, y = Math.sin(a) * q; Y("Ot").dort(M(u - x, 0.012, d - y), M(u + y * 0.6, 0.016, d - x * 0.6), M(u + x, 0.014, d + y), M(u - y * 0.6, 0.018, d + x * 0.6), [0, 0, 1, 0, 1, 1, 0, 1], Z.sec([[0.3, 0.14, 0.05], [0.42, 0.24, 0.06], [0.2, 0.1, 0.05]])); }
  }
  o.yap = () => { const bos = (x, y) => { const [u, d] = M.ters(x, y); return u > -5 && u < 9.4 && d > -4 && d < 8; }; aralikAc(S, o, bos); ayikla(S, o, (x, y) => !bos(x, y)); kabirler(); duvar(); cevre(); };
  // Kabirlerin çevresine dökülen yapraklar; duvarın üstünde sık ağaç gölgesi
  { const once = o.yap; o.yap = () => { once(); const A2 = sokakK(S, 535); A2.yaprak(Q, 200, (q) => [-2.5 + q() * 11, 2.3 + q() * 2.6], ["#8a6248", "#a3785a", "#6f4f3c", "#b59676"], { boy: 0.055 }); agacKoy(S, [["cinar", Q(-1.2, -5.4), 0.8, "ihlamur"], ["cinar", Q(6.6, -5.8), 0.85, "ihlamur"], ["cinar", Q(2.4, -6.6), 0.9, "ihlamur"]]); }; }
  return o;
}
