// EVRANOS DEDE TÜRBESİ (Karagümrük): sokak boyunca alçak, mavi boyalı kaba sıvalı duvar; koyu yeşil çerçeveli iki kemerli pencere, ortada tablalı kapı, taşkın saçak kuşağı. Üstü açıktır.
// Dayanak: Commons'taki iki serbest dış fotoğraf (ölçüler ikisinden birlikte çözüldü), yer ve en OpenStreetMap'ten.
// Tahminler: görünmeyen üç duvar, içerideki üç kabrin biçimi ve aralığı (iç fotoğraf yok; dizilişi kayıttan). Kapı üstündeki levhanın yazısı tam okunamadığından yazılmadı.
import { rasgele, doku } from "./dokular.js";
import { cubuk } from "./hudayi.js";
import { ot } from "./uc-kumbetler-orgu.js";
import { takim, kf } from "./tahir-zuhre-orgu.js";
import { kemerN } from "./bursa-ortak.js";
import { isle } from "./foto.js";
import { Mt } from "./bursevi-hayrani-doku.js";
import { ayikla, T_ } from "./fatma-hanim-ortak.js";
import { kar, aralikAc } from "./cimcime-ortak.js";
import { soMalzeme } from "./surici-orgu.js";
import { yonV, kupTasT } from "./dort-turbe-ortak.js";
import { D4, yerM } from "./pasa-ortak.js";
import { cepheM, acikP, acikYan, yolCubuk, kabaSivaT, zeminK } from "./bulut-k-ortak.js";

const R = { mavi: T_(["#79b2d6"])[0], maviA: T_(["#92c6e2"])[0], yesil: T_(["#192e2b"])[0], yesilA: T_(["#365349"])[0], tas: T_(["#a9a59c", "#b6b1a6", "#9c978d"]), mermer: T_(["#dcdbd6", "#cfcec9"]), beyaz: T_(["#d8d6d0"])[0], ot: T_(["#6b7d42", "#7f8f4d", "#58692f"]), toprak: T_(["#8a7a64"])[0], harc: T_(["#a59c8e"])[0] };
const AZ = 199.3, O = [-0.97, -2.6], KT = 0.24; // duvar kalınlığı
const malz = (cep) => soMalzeme("evr", cep, 4110, (Y) => ({ evrMavi: isle(Mt({ map: doku(Y(kabaSivaT(4111)), { tam: true }), roughness: 0.93 }), "puruzlu", { uv: [4, 4], guc: 0.3, kabart: 1.1, doy: 0.03 }), evrYol: yerM(Y, kupTasT(4115, [138, 134, 134], { sira: 13, en: [88, 150], derz: "#5e5a58", renkO: 3 })), evrBoya2: Mt({ roughness: 0.5 }) }));
export function evranosDede(S) {
  const g = S.ham(0, 0) - 0.12, r = rasgele(1495), cep = !!S.cep, M = cepheM(O, AZ, g), H = 3.074, Q = M.q, W = (u, d, h) => M(u, h, d);
  // Yapının köşeleri haritadan: u -2.54..2.54, derinlik 5.2..5.8
  const P = [[-2.54, 0], [2.54, 0], [2.3, -5.65], [-1.98, -5.65]], POL = [P[0], P[1], P[2], P[3]].map(([u, d]) => Q(u, d)); // saat yönünün tersine
  const tab = (u) => 0.26 + 0.024 * (u + 2.54);
  const yer = zeminK(g, [[M, -5.5, 5.5, -7, 1.35, (u) => tab(Math.max(-2.54, Math.min(2.54, u))) - 0.03, 3.4]]);
  const o = {
    C: O, g, W: (x, y, h) => [x, y, g + h], F: 0.5, T: (x, y) => [x, y], merkez: Q(0, -0.4), yari: 4, on: yonV(AZ - 6), tepe: 3.3, vakit: "ogle", hedefKay: [0, 0], engeller: [], insanOto: 0, icKat: g + 0.5, icMalzeme: () => malz(cep), yama: { m: Q(0, 0), y: 9 }, yayDar: [-7, 7], yer,
    serbest: (x, y) => { const [u, d] = M.ters(x, y); return Math.abs(u) < 2.9 && d < 0.35 && d > -6 ? false : undefined; },
    dolu: [POL], sil: (b) => { const [u, d] = M.ters(...b.m); return Math.abs(u) < 2 && d < 0 && d > -5; }, alan: [["kaldirimZ", [Q(-9, 1.5), Q(9, 1.5), Q(9, -0.2), Q(-9, -0.2)]]], agac: [], yuru: [...Q(0.4, 4.5), ...Q(0, 0)]
  };
  o.bakisSec = () => { const dikey = globalThis.innerWidth < globalThis.innerHeight * 0.8; o.bakis = { u: yonV(AZ - 6), e: 0.02, d: dikey ? 11.5 : 7.6 }; }; o.bakisSec();
  o.ziyaret = () => [
    { yol: [W(1.4, 6.4, 1.75), W(0.9, 5.6, 1.72)], bak: M(0, 1.75), ad: "Evranos Dede", yazi: "Karagümrük’te, sokak üzerindeki küçük bir ziyaret yeridir. Evranos Dede’nin İstanbul’un fethi için gelen dervişlerden olduğu kabul edilir; vefat yılı olarak 1495 gösterilir." },
    { yol: [W(2.6, 3.0, 1.75), W(2.1, 2.5, 1.75)], bak: M(1.2, 1.8, -0.1), ad: "Kemerli pencere", yazi: "Duvar maviye boyalı kaba sıvadır. Kapının iki yanında, küçük camlı ve koyu yeşil çerçeveli birer kemerli pencere bulunur." },
    { yol: [W(0.3, 2.9, 1.78), W(-0.05, 2.1, 1.78)], bak: M(-0.1, 1.72, -0.2), ad: "Kapı", yazi: "Kaynağa göre içerisi üstü açık küçük bir haziredir. Solda Evranos Dede, ortada Hüsameddin Efendi, sağda Şeyh Şücâ Efendi yatar. İçinin fotoğrafı bulunmadığı için ziyaret kapıda biter; kabirler yaklaşık çizildi. Burada bir Fâtiha okunur." }
  ];
  o.insan = () => [];
  const T = takim(S, "evr", { r, L: R.tas, dz: R.harc }), { Y, sec, pano, kutu } = T;
  const X = [[-1.448, 0.608, 1.19, 1.93, 0.495], [-0.098, 0.52, 0.556, 1.8, 0.448], [1.325, 0.635, 1.19, 1.93, 0.495]]; // x, yarım en, alt, üzengi, kemer
  const F = X.map(([x, w, a, y, k]) => acikP(x, w, a, kemerN(w, k, y, 26, x)));
  // Çerçeve: kemer boyunca eni e, d0 yüz, d1 arka
  const cerc = (i, e, d0, d1, c, alt = e) => { const [x, w, a, y, k] = X[i], ic = acikP(x, w - e, a + alt, kemerN(w - e, k - e * 0.9, y, 26, x)); pano("evrBoya", M, F[i], d0, c, undefined, [ic]); acikYan(T, "evrBoya", M, ic, d0, d1, kar(c, 0.8)); return ic; };
  function pencere(i) {
    const [x, w, a, y, k] = X[i], y2 = R.yesil, d = -0.17, f = kf(w, k, y, x); pano("evrBoya", M, F[i].map(([u, h]) => [x + (u - x) * 1.012, h]), 0.006, y2, undefined, [cerc(i, 0.035, 0.012, d, y2, 0.03)]); // ince söve boyası
    kutu("evrBoya", M, x, a - 0.012, 2 * w, 0.055, d, 0.03, R.yesilA); const e = 0.075, P2 = acikP(x, w - 0.035, a + 0.03, kemerN(w - 0.035, k - 0.03, y, 26, x)), I2 = acikP(x, w - 0.035 - e, a + 0.03 + e, kemerN(w - 0.035 - e, k - 0.03 - e, y, 26, x)); pano("evrBoya", M, P2, d + 0.02, y2, undefined, [I2]); acikYan(T, "evrBoya", M, I2, d + 0.02, d - 0.04, kar(y2, 0.8)); pano("evrCam", M, P2, d - 0.03);
    // Kayıtlar: üç dikme, ortadaki ikisi iç kemere çıkar; kemerde ışınlar
    const q = 0.026, W2 = w - 0.035 - e, s = W2 / 2, Y0 = y - 0.03, top = Y0 + 0.27, bar = (u, h0, h1) => kutu("evrBoya", M, u, h0, q, h1 - h0, d - 0.025, d + 0.012, R.yesilA), yat = (h) => kutu("evrBoya", M, x, h - q / 2, 2 * W2, q, d - 0.025, d + 0.016, R.yesilA), Kn = kemerN(s, 0.24, Y0, 14, x);
    bar(x - s, a + 0.1, Y0); bar(x + s, a + 0.1, Y0); bar(x, a + 0.1, top - 0.02); const n = 3; for (let j = 0; j < n; j++) yat(Y0 - (j * (Y0 - a - 0.1)) / n); yolCubuk(S, "evrBoya", M, Kn, d, 0.017, R.yesilA); for (const t of [-0.78, -0.4, 0, 0.4, 0.78]) { const c = [x + Math.sin(t) * s * 0.98, Y0 + Math.cos(t) * 0.24]; let l = 0; while (l < 0.6 && Math.abs(c[0] + Math.sin(t) * l - x) < W2 && c[1] + Math.cos(t) * l < f(c[0] + Math.sin(t) * l) - 0.09) l += 0.01; cubuk(S, "evrBoya", M(...c, d), M(c[0] + Math.sin(t) * l, c[1] + Math.cos(t) * l, d), 0.014, R.yesilA, 5); }
  }
  function kapi() {
    const [x, w, a, y, k] = X[1], d = -0.2, y2 = R.yesil, c1 = kar(R.yesil, 1.5); pano("evrBoya", M, F[1].map(([u, h]) => [x + (u - x) * 1.012, h]), 0.006, y2, undefined, [cerc(1, 0.03, 0.012, d, y2, 0)]); pano("evrBoya", M, F[1], d, y2); for (const e of [-1, 1]) kutu("evrBoya", M, x + e * (w - 0.06), a, 0.075, 1.35, d, d + 0.03, y2);
    for (const e of [-1, 1]) for (let j = 0; j < 4; j++) { const h = a + 0.08 + j * 0.31, X0 = x + e * 0.2; for (const [p, z, t] of [[0, 0.022, 1.3], [0.025, 0.008, 0.75], [0.05, 0.018, 1.15]]) kutu("evrBoya", M, X0, h + p, 0.33 - 2 * p, 0.27 - 2 * p, d, d + z, kar(y2, t)); }
    kutu("evrBoya", M, x, a + 1.33, 2 * w - 0.12, 0.035, d, d + 0.03, c1); yolCubuk(S, "evrBoya", M, kemerN(0.21, 0.2, a + 1.38, 12, x), d + 0.01, 0.014, c1); for (const t of [-0.8, -0.3, 0.3, 0.8]) cubuk(S, "evrBoya", M(x + Math.sin(t) * 0.21, a + 1.38 + Math.cos(t) * 0.2, d + 0.01), M(x + Math.sin(t) * 0.4, a + 1.38 + Math.cos(t) * 0.36, d + 0.01), 0.011, c1, 5);
    kutu("evrMavi", M, x, a - 0.1, 2 * w + 0.02, 0.1, d, 0.05, R.maviA); kutu("evrDemir", M, x + 0.36, a + 0.86, 0.035, 0.12, d + 0.03, d + 0.06, [0.4, 0.4, 0.4]);
  }
  function duvarlar() {
    const uv = (u, h) => [u / 4, h / 4]; pano("evrMavi", M, D4(-2.54, 2.54, 0, 2.82), 0, R.mavi, uv, F.map((p) => p.map(([u, h]) => [u, h]))); kutu("evrMavi", M, 0, -0.3, 5.08, 0.62, -0.02, 0.025, kar(R.mavi, 0.86)); F.forEach((p) => acikYan(T, "evrMavi", M, p, 0, -KT, R.mavi));
    // Görünmeyen üç duvar: sade sıva
    const ic = [[-2.3, -KT], [2.3, -KT], [2.07, -5.4], [-1.76, -5.4]].map(([u, d]) => Q(u, d)); for (let i = 0; i < 4; i++) { const a = POL[i], b = POL[(i + 1) % 4], c = ic[i], e = ic[(i + 1) % 4], l = Math.hypot(b[0] - a[0], b[1] - a[1]) / 4; if (i) Y("Siva").dort([...a, g - 0.4], [...b, g - 0.4], [...b, g + 2.82], [...a, g + 2.82], [0, 0, l, 0, l, 0.8, 0, 0.8], R.beyaz); if (i) Y("Siva").dort([...e, g], [...c, g], [...c, g + 2.95], [...e, g + 2.95], [0, 0, l, 0, l, 0.8, 0, 0.8], kar(R.beyaz, 0.95)); Y("Siva").dort([...a, g + 2.95], [...b, g + 2.95], [...e, g + 2.95], [...c, g + 2.95], [0, 0, l, 0, l, 0.1, 0, 0.1], kar(R.beyaz, 0.9)); if (i) Y("Siva").dort([...a, g + 2.82], [...b, g + 2.82], [...b, g + 2.95], [...a, g + 2.95], [0, 0, l, 0, l, 0.03, 0, 0.03], R.beyaz); }
    pano("evrSiva", (u, h) => M(-u, h, -KT), D4(-2.3, 2.3, 0.3, 2.9), 0, kar(R.beyaz, 0.95), uv, F.map((p) => p.map(([u, h]) => [-u, h])));
    // Taşkın saçak kuşağı ve üst dudağı
    kutu("evrMavi", M, 0, 2.8, 5.12, H - 2.8 - 0.035, -KT, 0.177, R.maviA, 0.7); kutu("evrMavi", M, 0, H - 0.035, 5.16, 0.04, -KT - 0.02, 0.215, kar(R.maviA, 1.03), 0.7);
    // Kapı üstünde beyaz levha: yazısı tam okunamadığından yalnız çerçevesi var
    kutu("evrBoya", M, -0.06, 2.395, 0.684, 0.33, 0, 0.022, R.mermer[0]); for (const [u, h, w, b] of [[-0.06, 2.42, 0.62, 0.008], [-0.06, 2.692, 0.62, 0.008], [-0.366, 2.42, 0.008, 0.28], [0.246, 2.42, 0.008, 0.28]]) kutu("evrBoya", M, u, h, w, b, 0.02, 0.026, [0.35, 0.36, 0.38]);
    // Yağmur boruları
    const boru = (L, q, c) => { for (let i = 1; i < L.length; i++) cubuk(S, "evrBoya", M(...L[i - 1]), M(...L[i]), q, c, 10); }; boru([[-2.62, 3.5, 0.07], [-2.62, 1.75, 0.07], [-2.54, 1.6, 0.07], [-2.36, 1.52, 0.07], [-2.3, 1.42, 0.06]], 0.05, R.maviA); boru([[-2.2, 2.8, 0.06], [-2.3, 1.5, 0.06], [-2.32, 0.25, 0.06]], 0.045, kar(R.maviA, 0.95)); boru([[2.64, 3.9, 0.08], [2.64, 0.36, 0.08]], 0.055, R.mermer[0]); for (const h of [1.2, 2.2, 3.3]) kutu("evrBoya", M, 2.64, h, 0.15, 0.03, 0, 0.14, [0.6, 0.6, 0.6]);
  }
  function icerisi() { // üstü açık hazire: kayıttaki üç kabir, taşları sade
    Y("Beton").duz([[-2.3, -KT], [2.3, -KT], [2.07, -5.4], [-1.76, -5.4]].map(([u, d]) => Q(u, d)), null, g + 0.5, R.toprak, 4);
    for (const [i, u] of [-1.2, 0.05, 1.25].entries()) { const N = (a, h, b) => M(u + a, h, -3 + b), c = sec(R.mermer); for (const e of [-1, 1]) kutu("evrTas", N, e * 0.36, 0.42, 0.1, 0.36, -0.95, 0.95, c); for (const e of [-1, 1]) kutu("evrTas", N, 0, 0.42, 0.62, 0.36, e * 0.95 - 0.05, e * 0.95 + 0.05, c); kutu("evrBeton", N, 0, 0.42, 0.62, 0.28, -0.9, 0.9, kar(R.toprak, 0.8)); kutu("evrTas", N, 0, 0.6, 0.34 - i * 0.02, 1.0 + (i % 2) * 0.12, -1.0, -0.9, c); kutu("evrTas", N, 0, 0.6, 0.26, 0.62, 0.9, 0.98, c); for (let k = 0; k < (cep ? 6 : 22); k++) ot(Y("Ot"), N((r() - 0.5) * 0.55, 0.7, (r() - 0.5) * 1.6), 0.06 + r() * 0.1, r, R.ot, 5); }
  }
  function sokak() { // yaya kaldırımı
    const n = 14, u0 = -9, u1 = 9, z = (u, d) => { const q = Q(u, d); return [...q, yer(...q, S.ham(...q)) + 0.035]; }; for (let i = 0; i < n; i++) { const a = u0 + ((u1 - u0) * i) / n, b = u0 + ((u1 - u0) * (i + 1)) / n; Y("Yol").dort(z(a, 1.45), z(b, 1.45), z(b, -0.05), z(a, -0.05), [a / 4, 0, b / 4, 0, b / 4, 0.37, a / 4, 0.37], [1, 1, 1]); const [p, q] = [z(a, 1.45), z(b, 1.45)], l = Math.hypot(q[0] - p[0], q[1] - p[1]); S.kutu("evrTas", [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], [(q[0] - p[0]) / l, (q[1] - p[1]) / l], (p[2] + q[2]) / 2 - 0.3, l - 0.012, 0.14, 0.31, kar(sec(R.tas), 0.95), 0.8); }
  }
  o.yap = () => { const bos = (x, y) => { const [u, d] = M.ters(x, y); return Math.abs(u) < 9 && d < 11 && d > -6; }; aralikAc(S, o, bos); ayikla(S, o, (x, y) => !bos(x, y)); duvarlar(); pencere(0); pencere(2); kapi(); icerisi(); sokak(); };
  return o;
}
