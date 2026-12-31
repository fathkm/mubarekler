// HÜSEYİN SÂDIK TÜRBESİ (Balat): yeşil fayans kaplı, beşik çatılı küçük yapı. Dar yüzü sokağa, uzun yüzü ve kapısı yandaki açıklığa bakar; kapının önünde yeşil direkli sundurma ve fayanslı masa vardır.
// Dayanak: Commons'taki üç serbest fotoğraf (Sadrettin; Zeynel Cebeci). Ölçüler üç kameranın ortak çözümünden, yer ve yön haritadan. Levhalardaki besmele, Allah ve Muhammed yazıları ile ad levhası fotoğrafta açıkça okunuyor; hattı aynı değildir, metni aynıdır.
// Tahminler: arka yüz, çatının fotoğrafta görünmeyen yarısı. İçi fotoğrafsız olduğundan yapılmadı.
// Yerel eksen: a uzun yüze bakanın sağına (güneybatı), b açıklığa (kuzeybatı), h yukarı; (0, 0) iki yüzün ortak köşesi.
import { tuval, rasgele } from "./dokular.js";
import { yaz } from "./bursa-ortak.js";
import { cubuk } from "./hudayi.js";
import { kar, aralikAc } from "./cimcime-ortak.js";
import { egik, kiremit } from "./ahmed-gazi-becin-ortak.js";
import { eksen, sahneO, bosalt, takimla } from "./sahabe-ortak.js";
import { D4 } from "./vezir-ortak.js";
import { Mt, T_ } from "./bursevi-hayrani-doku.js";
import { isle } from "./foto.js";
import { doku } from "./dokular.js";
import { renk } from "./yapi.js";
import { eMalzeme, levhaM, karoT, parkeT, kafes, fener, doseme, yerM } from "./bulut-e-ortak.js";
import { cevre30, YES } from "./cevre30.js";
import { renkAyar } from "./renk31.js";

const AZ = 335.8, L = 6.65, EN = 4.05, HP = 3.76, HU = 3.95; // uzun yüz, dar yüz, pahın altı ve üstü
const SR = -2.02, HR = 4.88, SB = 0.5, HB = 4.13, SA = -4.1, HA = 4.36; // mahya, sağ ve sol saçak
const R = { bir: [1, 1, 1], yesilD: renk("#3a5340"), yesilK: renk("#36513a"), kapi: renk("#3b5a48"), ahsap: renk("#7a4a30"), lambri: renk("#6b4638"), sac: renk("#5e3a2a"), oluk: renk("#9ba593"), beyaz: renk("#f3ebdb"), kiremit: T_(["#b5715c", "#a5624f", "#c0806a", "#96594a"]), mermer: T_(["#f3ead9", "#e8dfcd"]), siva: renk("#d3b192"), gri: renk("#bdbcab"), pembe: renk("#c99a80"), boru: renk("#d5cfc2"), altin: renk("#b89650"), cicek: renk("#7d5b47") };
/* ---------- Dokular ---------- */
const cicek = (x, X, Y, q, yap, gob, n = 6) => { x.fillStyle = yap; for (let i = 0; i < n; i++) { const f = (i / n) * 6.2832 + 0.3; x.beginPath(); x.ellipse(X + Math.cos(f) * q * 0.62, Y + Math.sin(f) * q * 0.62, q * 0.4, q * 0.27, f, 0, 7); x.fill(); } x.fillStyle = gob; x.beginPath(); x.arc(X, Y, q * 0.3, 0, 7); x.fill(); };
// Besmele levhası: köşeleri siyah zeminli dal bezemeli, dilimli krem göbek, kırmızı cetvel
const besmeleT = () => { const [c, x] = tuval(1024, 640), r = rasgele(1024), w = 1024, h = 640; x.fillStyle = "#d8c7a8"; x.fillRect(0, 0, w, h); x.fillStyle = "#1c1b20"; x.fillRect(16, 16, w - 32, h - 32); x.lineCap = "round";
  for (let i = 0; i < 260; i++) { const X = 24 + r() * (w - 48), Y = 24 + r() * (h - 48), f = r() * 6.28, q = 9 + r() * 13; x.strokeStyle = r() < 0.75 ? "#dcd2bd" : "#6f9a8c"; x.lineWidth = 4 + r() * 3; x.beginPath(); x.arc(X, Y, q, f, f + 2.6); x.stroke(); } for (const X of [74, w - 74]) for (const Y of [66, h - 66]) { for (const [a, b] of [[52, 8], [-8, 48]]) cicek(x, X + a * Math.sign(w / 2 - X), Y + b * Math.sign(h / 2 - Y), 24, "#9db5a5", "#d8c7a8"); cicek(x, X, Y, 36, "#c2483f", "#e6b7a4"); }
  const N = 160, yol = (k) => { x.beginPath(); for (let i = 0; i <= N; i++) { const f = (i / N) * 6.2832, C = Math.cos(f), Z = Math.sin(f), e = 0.62, q = 1 + 0.035 * Math.abs(Math.sin(f * 8)) - 0.02; x.lineTo(w / 2 + Math.sign(C) * Math.abs(C) ** e * (w / 2 - k) * q, h / 2 + Math.sign(Z) * Math.abs(Z) ** e * (h / 2 - k) * q); } x.closePath(); }; yol(26); x.fillStyle = "#e0cfae"; x.fill(); yol(38); x.strokeStyle = "#b23a2c"; x.lineWidth = 11; x.stroke();
  x.save(); x.translate(w / 2, 300); x.scale(1, 1.55); yaz(x, "بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيمِ", 0, 0, 830, 230, "#241d3a"); x.restore(); return c; };
// İsim karoları: lâcivert üstüne beyaz çiçekli kenar, köşesi pahlı beyaz göbek
const isimT = (t, kay = 0) => { const n = 512, [c, x] = tuval(n), r = rasgele(512); x.fillStyle = "#cfd3da"; x.fillRect(0, 0, n, n); x.fillStyle = "#2b3f8f"; x.fillRect(8, 8, n - 16, n - 16); x.lineCap = "round"; for (let i = 0; i < 130; i++) { const s = i % 4, a = 60 + r() * 392, b = 22 + r() * 36, p = [[a, b], [n - b, a], [a, n - b], [b, a]][s], f = r() * 6.28; x.strokeStyle = "#cdd6ea"; x.lineWidth = 3; x.beginPath(); x.arc(...p, 5 + r() * 7, f, f + 2.4); x.stroke(); } for (let s = 0; s < 4; s++) for (const a of [170, 342]) cicek(x, ...[[a, 40], [n - 40, a], [a, n - 40], [40, a]][s], 19, "#eef1f6", "#5a6fae"); for (const X of [46, n - 46]) for (const Y of [46, n - 46]) cicek(x, X, Y, 32, "#f4f5f6", "#8a7a86");
  x.beginPath(); for (const [X, Y] of [[126, 72], [n - 126, 72], [n - 72, 126], [n - 72, n - 126], [n - 126, n - 72], [126, n - 72], [72, n - 126], [72, 126]]) x.lineTo(X, Y); x.closePath(); x.fillStyle = "#efeadf"; x.fill(); x.strokeStyle = "#8fa3d0"; x.lineWidth = 5; x.stroke(); yaz(x, t, 256 + kay, 236, 330, 250, "#17161c"); return c; };
const adT = () => { const [c, x] = tuval(768, 512); x.fillStyle = "#a98548"; x.fillRect(0, 0, 768, 512); x.fillStyle = "#1c1c1f"; x.fillRect(24, 24, 720, 464); x.fillStyle = "#d9c089"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = "700 78px Georgia, 'Times New Roman', serif"; x.fillText("Hz. HÜSEYİN SADIK", 384, 185, 640); x.font = "700 38px Georgia, 'Times New Roman', serif"; x.fillText("RADİALLAHÜ - ANHUMA", 384, 365, 480); x.fillRect(224, 268, 320, 4); return c; };
const hsMalzeme = (cep) => eMalzeme("hsd", cep, 667, (Y) => {
  const cini = (c, ro, kb = -6) => isle(Mt({ map: doku(c, { tam: true }), ...(cep ? {} : { bumpMap: doku(c, { renk: false }), bumpScale: kb }), roughness: ro }), "mermer", { uv: [1, 1], guc: 0.1, kabart: 0.12, doy: 0.02 });
  return { hsdKaro: cini(Y(karoT(["#4d6836", "#475f31", "#536e3b", "#4a6333"], "#9c9a76", 41, { k: 4 })), 0.42), hsdKoyu: cini(Y(karoT(["#273327", "#232e23", "#2b382b"], "#a39d82", 42, { lek: 0.6, k: 4 })), 0.46), hsdBeyaz: cini(Y(karoT(["#f5ecd9", "#f0e6d2", "#f8f0de"], "#c4b99f", 43, { lek: 0 })), 0.3), hsdParke: yerM(Y(parkeT(["#c3b6a0", "#b8ab96", "#cabda7", "#bcad97"], "#857b69", 44, [51.2, 25.6]))),
    hsdBes: levhaM(besmeleT(), cep, { roughness: 0.35 }), hsdAllah: levhaM(isimT("اللّٰه"), cep, { roughness: 0.35 }), hsdMuh: levhaM(isimT("مُحَمَّد"), cep, { roughness: 0.35 }), hsdAd: levhaM(adT(), cep, { roughness: 0.4 }), hsdIsik: Mt({ color: "#a59b8b", roughness: 0.25 }), hsdCamK: Mt({ color: "#23211f", roughness: 0.18, metalness: 0.2 }) };
});

export function huseyinSadik(S) {
  const X = eksen(S, [1.34, 0.69], AZ, [9, 8], 0.05), { P, ab, W, g, hat, Q, n: n0, t: t0 } = X;
  const o = sahneO(S, X, {
    yari: 5, tepe: 5.4, icMalzeme: () => hsMalzeme(S.cep), icKat: g, merkez: P(2.7, -1.2), hedefKay: [t0[0] * -0.4 + n0[0] * 0.7, t0[1] * -0.4 + n0[1] * 0.7], bakisAyar: { u: -1.5, e: 0.03, d: 8.2, dik: { s: -1.7, e: 0.05, d: 10 } }, yayDar: [-8, 8], vakit: "sabah",
    serbest: (x, y) => { const [a, b] = ab(x, y); if (a > -0.6 && a < 7 && b > -4.2 && b < 1.6) return false; if (a > 4.3 && a < 6.8 && b > 1.2 && b < 2.6) return false; if ((a > -9 && a <= -0.6 && b > -5 && b < 5.2) || (a > -0.7 && a < 6.4 && b > 1.6 && b < 4.7)) return true; return undefined; },
    dolu: [Q(0, L, -EN, 0), Q(4.45, 6.6, 1.45, 2.35)], sil: () => false, alan: [["tasZ", Q(-5, 9, -4, 5)]], yuru: [...P(-4.5, 3), ...P(3.6, 2.2), ...P(5.2, 0.8)]
  });
  o.ziyaret = () => [
    { yol: [W(-5, 4.6, 1.7), W(-3.6, 4.1, 1.65)], bak: W(1.6, -0.8, 2.3), ad: "Hüseyin Sâdık Türbesi", yazi: "Balat’ın dar sokakları arasında, dışı yeşil fayansla kaplı küçük bir yapıdır. Dar yüzü sokağa, uzun yüzü ile kapısı yandaki açıklığa bakar. Üç fotoğraftan ölçülerek çizildi." },
    { yol: [W(-4.6, 1, 1.65), W(-3.5, -1.95, 1.65)], bak: W(0, -2, 2.95), ad: "Sokak yüzü", yazi: "Ahşap kafesli iki pencerenin üstünde türbedeki zatın adı yazılı levha, daha yukarıda besmele vardır. Yanlardaki fayanslarda “Allah” ve “Muhammed” yazar. Levhaların metni fotoğraftaki gibidir, hattı birebir değildir." },
    { yol: [W(-1.4, 3.8, 1.65), W(1.9, 3.6, 1.65)], bak: W(2.2, 0, 1.9), ad: "Yan pencere", yazi: "Halk arasında sahâbe olarak anılır; bakılan kaynaklarda bu doğrulanamamıştır, anlatılanlar yerel rivayettir. Kabrinin fetihten sonra mânevî keşifle bulunduğuna inanılır." },
    { yol: [W(3.7, 2.9, 1.65), W(2.75, 2.05, 1.6)], bak: W(5.2, -0.3, 1.4), ad: "Kapı", yazi: "Kapının önünde yeşil direkli bir sundurma ve fayans kaplı bir masa durur. Kaynağa göre içeride sade bir sanduka vardır. İçinin serbest lisanslı fotoğrafı bulunamadığı için ziyaret kapıda biter. Burada bir Fâtiha okunur." }
  ];
  o.insan = () => [];
  takimla(S, "hsd", o, T_(["#dddddd"]), renk("#a9b597"), 667); const { r, T_: T } = o, { Y, sec, pano, kutu, cep } = T;
  // Karo düzeni: 0,33 × 0,44 m; u0, h0 derzin geçtiği yer
  const karoUv = (u0, h0 = 0.39) => (u, h) => [(u - u0) / 1.32, (h - h0) / 1.76], cizgi = (M, ad, u0, u1, h0, h1, c, d = 0.022) => kutu(ad, M, (u0 + u1) / 2, h0, u1 - u0, h1 - h0, 0, d, c);
  const delik = (M, ad, u0, u1, h0, h1, der, taban = true) => { const A = [[u0, h0], [u0, h1], [u1, h1], [u1, h0]]; for (const [p, q, m] of [[A[0], A[1], 0.75], [A[1], A[2], 0.3], [A[2], A[3], 0.9], ...(taban ? [[A[3], A[0], 1.1]] : [])]) { const B = [p, q], s = (z, k) => M(...B[k], z); S.b(ad).dort(s(0, 0), s(0, 1), s(-der, 1), s(-der, 0), [0.03, 0.03, 0.03, 0.22, 0.2, 0.22, 0.2, 0.03], [m, m, m]); } };

  // Kafesli pencere: beyaz doğrama, koyu cam, önde ahşap kafes
  function pencere(M, u0, u1, h0, h1, ad, orta) {
    delik(M, ad, u0, u1, h0, h1, 0.16); const z = -0.12, w = u1 - u0, b = R.beyaz; pano("hsdCamK", M, D4(u0, u1, h0, h1), z - 0.02); for (const u of [u0 + 0.04, u1 - 0.04]) kutu("hsdBoya", M, u, h0, 0.08, h1 - h0, z - 0.02, z + 0.03, b); for (const h of [h0, h1 - 0.08]) kutu("hsdBoya", M, u0 + w / 2, h, w, 0.08, z - 0.02, z + 0.03, b);
    if (orta) { const hk = h0 + (h1 - h0) * 0.6; kutu("hsdBoya", M, u0 + w / 2, hk, w, 0.13, z - 0.02, z + 0.04, b); kutu("hsdBoya", M, u0 + w / 2, h0, 0.17, hk - h0, z - 0.02, z + 0.04, b); kutu("hsdBoya", M, u0 + w / 2, h0 - 0.05, w + 0.06, 0.06, -0.14, 0.035, R.yesilD); } else kutu("hsdBoya", M, u0 + w / 2, h0 - 0.03, w, 0.04, -0.14, 0.02, renk("#5d7c8c"));
    kafes(Y("Ahsap"), M, u0 + 0.02, u1 - 0.02, h0 + 0.03, h1 - 0.02, -0.055, R.ahsap, { a: cep ? 0.25 : 0.168, e: 0.028 }); for (const u of [u0 + 0.012, u1 - 0.012]) kutu("hsdAhsap", M, u, h0, 0.024, h1 - h0, -0.07, -0.02, kar(R.ahsap, 0.85)); for (const h of [h0, h1 - 0.024]) kutu("hsdAhsap", M, u0 + w / 2, h, w, 0.024, -0.07, -0.02, kar(R.ahsap, 0.85));
  }
  /* ---------- Uzun yüz ---------- */
  function uzun() {
    const M = hat([0, 0], [L, 0]), uv = karoUv(0.19), k = "hsdKaro", W0 = [1.41, 2.73, 0.57, 3.16], K0 = [4.35, 5.82], y = R.yesilD;
    pano(k, M, D4(0, L, -0.15, HP), 0, R.bir, uv, [D4(...W0), D4(...K0, -0.02, 1.97), D4(...K0, 2.27, 3.0)]);
    // Üst pah: duvar içeri çekilir
    S.b(k).dort(M(0.1, HP), M(L, HP), M(L, HU, -0.05), M(0.1, HU, -0.05), [...uv(0.1, HP), ...uv(L, HP), ...uv(L, HU + 0.03), ...uv(0.1, HU + 0.03)], [1.75, 1.7, 1.6]); S.b(k).dort(M(0, HP), M(0.1, HP), M(0.1, HU, -0.05), M(0, 4.09, -0.002), [...uv(0, HP), ...uv(0.1, HP), ...uv(0.1, HU), ...uv(0.1, HU)], [1.2, 1.2, 1.2]); pano(k, M, D4(0.1, L, HU, HB + 0.12), -0.05, [0.85, 0.85, 0.85], uv);
    pencere(M, ...W0, k, true); // Çerçeve çizgileri ve boru
    for (const [a, b, c, d] of [[0.55, 0.585, 0, HP], [1.17, 1.21, 0.33, 3.47], [3.02, 3.05, 0.33, 3.47], [1.17, 3.05, 0.31, 0.335], [1.17, 3.05, 3.45, 3.475], [4.05, 4.085, 0, HP], [5.98, 6.01, 0, 3.3]]) cizgi(M, "hsdBoya", a, b, c, d, y, 0.034); cubuk(S, "hsdBoya", M(0.02, 3.56, 0.03), M(4.0, 3.52, 0.03), 0.014, R.altin, 6);
    // Kapı girintisi ve demir kapı
    delik(M, k, ...K0, 0, 1.97, 0.35, false); const z = -0.35, lx = 5.185, lw = 1.01; pano(k, M, [[K0[0], 0], [K0[1], 0], [K0[1], 1.97], [K0[0], 1.97]], z, [0.8, 0.8, 0.8], uv); const c = R.kapi; kutu("hsdBoya", M, lx, 0.02, lw, 1.92, z, z + 0.07, c); for (const e of [-1, 1]) kutu("hsdBoya", M, lx + e * (lw / 2 - 0.035), 0.02, 0.07, 1.92, z, z + 0.1, kar(c, 0.85)); kutu("hsdBoya", M, lx, 1.86, lw, 0.08, z, z + 0.1, kar(c, 0.85)); kutu("hsdBoya", M, lx, 1.12, lw, 0.05, z, z + 0.095, kar(c, 0.9)); pano("hsdCamK", M, D4(lx - 0.42, lx + 0.42, 1.17, 1.86), z + 0.075); for (let i = 0; i < 5; i++) { const u = lx - 0.3 + i * 0.15; cubuk(S, "hsdBoya", M(u, 1.17, z + 0.09), M(u, 1.86, z + 0.09), 0.008, R.sac, 5); } kutu("hsdBoya", M, lx, 0.12, lw - 0.2, 0.92, z, z + 0.082, kar(c, 1.12)); kutu("hsdBoya", M, lx - 0.36, 0.98, 0.1, 0.025, z, z + 0.14, R.beyaz);
    // Üst niş ve yuvarlak lamba
    delik(M, k, ...K0, 2.27, 3.0, 0.14); pano(k, M, D4(...K0, 2.27, 3.0), -0.14, [0.72, 0.72, 0.72], uv); for (const u of [4.74, 5.5]) kutu("hsdBoya", M, u, 2.27, 0.04, 0.73, -0.14, 0.004, kar(R.yesilD, 0.8)); { const h = 2.6, u = 5.21, D = (q, d) => Array.from({ length: 20 }, (_, i) => { const f = (i / 20) * 6.2832; return M(u + Math.cos(f) * q, h + Math.sin(f) * q, d); }); const hal = (A, B, ad, c2) => { for (let i = 0; i < 20; i++) S.b(ad).dort(A[i], A[(i + 1) % 20], B[(i + 1) % 20], B[i], [0, 0, 0.05, 0, 0.05, 0.05, 0, 0.05], c2); }; hal(D(0.15, -0.14), D(0.145, -0.07), "hsdBoya", kar(R.oluk, 0.7)); hal(D(0.145, -0.07), D(0.115, -0.05), "hsdBoya", R.oluk); hal(D(0.115, -0.05), D(0.07, -0.015), "hsdIsik", R.bir); hal(D(0.07, -0.015), D(0.001, 0.0), "hsdIsik", R.bir); for (const w of [[-1, 0, 1, 0], [0, -1, 0, 1]]) cubuk(S, "hsdBoya", M(u + w[0] * 0.13, h + w[1] * 0.13, 0.005), M(u + w[2] * 0.13, h + w[3] * 0.13, 0.005), 0.006, R.oluk, 4); }
    fener(S, "hsdBoya", "hsdIsik", M(3.88, 2.98, 0.2), n0, R.cicek, { b: 0.9 }); fener(S, "hsdBoya", "hsdIsik", M(6.25, 2.95, 0.2), n0, R.cicek, { b: 0.9 });
  }
  /* ---------- Sokak yüzü ---------- */
  function dar() {
    const HP = 3.88, HU = 4.09, M = hat([0, -EN], [0, 0]), u = (b) => b + EN, uv = karoUv(u(-3.3)), k = "hsdKoyu", P1 = [u(-2.98), u(-2.17), 0.61, 3.2], P2 = [u(-1.84), u(-1.02), 0.61, 3.2];
    pano(k, M, D4(0, EN, -0.15, HP), 0, R.bir, uv, [D4(...P1), D4(...P2)]); S.b(k).dort(M(0, HP), M(EN - 0.1, HP), M(EN - 0.1, HU, -0.05), M(0, HU, -0.05), [...uv(0, HP), ...uv(EN - 0.1, HP), ...uv(EN - 0.1, HU + 0.03), ...uv(0, HU + 0.03)], [2.6, 2.6, 2.5]); S.b(k).dort(M(EN - 0.1, HP), M(EN, HP), M(EN - 0.1, HU, -0.05), M(EN - 0.1, HU, -0.05), [...uv(EN - 0.1, HP), ...uv(EN, HP), ...uv(EN - 0.1, HU), ...uv(EN - 0.1, HU)], [2.4, 2.4, 2.3]);
    // Alınlık: çatı eğimine kadar
    const ust = (b) => (b > SR ? HR - ((HR - HB) * (b - SR)) / (SB - SR) : HR - ((HR - HA) * (SR - b)) / (SR - SA)); pano(k, M, [[0, HU], [EN - 0.1, HU], [EN - 0.1, ust(-0.1) - 0.02], [u(SR), HR - 0.02], [0, ust(-EN) - 0.02]], -0.05, [0.8, 0.8, 0.8], uv);
    pencere(M, ...P1, k, false); pencere(M, ...P2, k, false); for (const [a, b, c, d] of [[u(-3.44), u(-3.41), 0, HP], [u(-0.62), u(-0.585), 0, HP]]) cizgi(M, "hsdBoya", a, b, c, d, R.yesilD, 0.02); cubuk(S, "hsdBoya", M(u(-3.4), 3.78, 0.012), M(u(-0.62), 3.78, 0.012), 0.012, R.altin, 5);
    const lev = (ad, b0, b1, h0, h1, d, cer) => { kutu("hsdBoya", M, u((b0 + b1) / 2), h0 - 0.012, b1 - b0 + 0.024, h1 - h0 + 0.024, d - 0.005, d + 0.018, cer); pano(ad, M, D4(u(b0), u(b1), h0, h1), d + 0.0225, R.bir, (x, h) => [(x - u(b0)) / (b1 - b0), (h - h0) / (h1 - h0)]); };
    lev("hsdBes", -2.42, -1.63, 4.15, 4.61, -0.05, R.yesilD); lev("hsdAd", -2.24, -1.77, 3.44, 3.76, 0.0, R.altin); lev("hsdMuh", -3.31, -3.03, 3.13, 3.41, 0, R.gri); lev("hsdAllah", -0.98, -0.7, 3.13, 3.41, 0, R.gri);
    const n = [-t0[0], -t0[1]]; for (const b of [-3.62, -0.36]) fener(S, "hsdBoya", "hsdIsik", M(u(b), 3.24, 0.24), n, R.cicek, { b: 1.0, kol: 0.24 }); fener(S, "hsdBoya", "hsdIsik", M(u(SR), 4.3, 0.38), n, R.cicek, { b: 1.05, asili: 0.55 });
    // Sol öndeki yeşil direk
    cubuk(S, "hsdBoya", W(-0.38, -3.74, 0), W(-0.38, -3.74, 4.4), 0.045, R.yesilK, 10); cubuk(S, "hsdBoya", W(-0.38, -3.74, 0), W(-0.38, -3.74, 1.35), 0.062, kar(R.yesilK, 1.2), 10);
    const A = hat([L, -EN], [0, -EN]); pano("hsdSiva", A, D4(0, L, 0, HA), 0, R.gri);
  }
  /* ---------- Çatı, oluk, sundurma ---------- */
  function cati() {
    const A0 = -0.52, A1 = 3.88, A2 = 7.02, rk = (z) => kar(sec(R.kiremit, z), 0.82 + z() * 0.34), ince = cep ? { en: 0.32, boy: 0.56, k: 4 } : { en: 0.2, boy: 0.36, q: 0.045, k: 6 }, yuz = (p, q, t, k) => { const m = egik(p, q, t), l = m.l / 2; kiremit(Y("Kiremit"), m, m.L, () => l, r, rk, k); };
    // Sağ eğim iki parça: önde kısa saçak, kapı tarafında sundurmaya uzanan kanat
    yuz(W(A0 + 0.06, SB, HB), W(A1, SB + 0.12, HB - 0.08), W((A0 + A1) / 2, SR, HR), ince); yuz(W(A1, 1.5, 3.68), W(A2, 1.85, 3.58), W((A1 + A2) / 2, SR, HR), ince); yuz(W(L, SA, HA), W(A0 + 0.06, SA, HA), W((L + A0) / 2, SR, HR), { ...ince, k: 4 });
    // Mahya
    const q = 0.09; for (let a = A0; a < A2 - 0.1; a += 0.4) { const H = [0.004, 0].map((k, i) => Array.from({ length: 7 }, (_, z) => { const f = (z / 6) * Math.PI; return W(a + i * 0.42, SR + Math.cos(f) * q * (1.1 - i * 0.1), HR + 0.02 + k + Math.sin(f) * q); })); const c = rk(r); for (let z = 0; z < 6; z++) Y("Kiremit").dort(H[0][z], H[1][z], H[1][z + 1], H[0][z + 1], [0, 0, 0.4, 0, 0.4, 0.1, 0, 0.1], c); }
    // Ön kalkan: kahverengi sac bant, altında ahşap lambri tavan
    const Lm = Y("Ahsap"), bant = (p, q2, hh) => { S.b("hsdBoya").dort(p, q2, [q2[0], q2[1], q2[2] + hh], [p[0], p[1], p[2] + hh], [0, 0, 0.5, 0, 0.5, 0.05, 0, 0.05], R.sac); }; for (const [b0, h0, b1, h1] of [[SA - 0.02, HA, SR, HR], [SR, HR, SB, HB]]) { bant(W(A0, b0, h0 - 0.07), W(A0, b1, h1 - 0.07), 0.17); S.b("hsdBoya").dort(W(A0, b0, h0 + 0.1), W(A0, b1, h1 + 0.1), W(A0 + 0.12, b1, h1 + 0.1), W(A0 + 0.12, b0, h0 + 0.1), [0, 0, 0.5, 0, 0.5, 0.05, 0, 0.05], kar(R.sac, 1.4));
      const n = 8, e = (-0.09 - A0) / n; for (let i = 0; i < n; i++) { const a = A0 + i * e, k = kar(R.lambri, 0.85 + r() * 0.3); Lm.dort(W(a + 0.006, b1, h1 - 0.05), W(a + 0.006, b0, h0 - 0.05), W(a + e, b0, h0 - 0.05), W(a + e, b1, h1 - 0.05), [0, 0, 0.6, 0, 0.6, 0.05, 0, 0.05], k); Lm.dort(W(a, b1, h1 - 0.03), W(a, b0, h0 - 0.03), W(a + 0.012, b0, h0 - 0.03), W(a + 0.012, b1, h1 - 0.03), [0, 0, 0.6, 0, 0.6, 0.05, 0, 0.05], kar(R.lambri, 0.3)); } }
    // Yan saçağın altı
    const alt = (a0, a1, b1, h1, b2, h2) => { const n = 5; for (let i = 0; i < n; i++) { const f = i / n, e = (i + 0.95) / n, B = (a, k) => { const bb = a === a0 ? b1 : b2, hh = a === a0 ? h1 : h2, y0 = HR - ((HR - hh) * (-0.1 - SR)) / (bb - SR); return W(a, -0.1 + (bb + 0.1) * k, y0 + (hh - y0) * k - 0.05); }; Lm.dort(B(a0, f), B(a1, f), B(a1, e), B(a0, e), [0, 0, 1, 0, 1, 0.05, 0, 0.05], kar(R.lambri, 0.9 + r() * 0.2)); } }; alt(A0, A1, SB, HB, SB + 0.12, HB - 0.08); alt(A1, A2, 1.5, 3.68, 1.85, 3.58);
    { const x = (b, bb, hh) => HR - ((HR - hh) * (b - SR)) / (bb - SR); Lm.dort(W(A1, -0.1, x(-0.1, 1.5, 3.68)), W(A1, 1.5, 3.66), W(A1, SB + 0.12, HB - 0.06), W(A1, -0.1, x(-0.1, SB + 0.12, HB - 0.08)), [0, 0, 0.5, 0, 0.5, 0.1, 0, 0.1], kar(R.lambri, 0.8)); }
    // Oluklar: yarım boru
    const oluk = (p, q2, c, rr) => { const d = [q2[0] - p[0], q2[1] - p[1]], l = Math.hypot(...d), y = [n0[0], n0[1]], N = 7, C = (pt, i, k) => { const f = Math.PI + (i / N) * Math.PI; return [pt[0] + y[0] * Math.cos(f) * rr * k, pt[1] + y[1] * Math.cos(f) * rr * k, pt[2] + Math.sin(f) * rr * k]; }; for (let i = 0; i < N; i++) { S.b("hsdBoya").dort(C(p, i, 1), C(p, i + 1, 1), C(q2, i + 1, 1), C(q2, i, 1), [0, 0, 0, 0.05, l / 2, 0.05, l / 2, 0], kar(c, 0.75 + 0.35 * Math.min(1, (i + 1) / N))); S.b("hsdBoya").dort(C(p, i + 1, 0.93), C(p, i, 0.93), C(q2, i, 0.93), C(q2, i + 1, 0.93), [0, 0, 0, 0.05, l / 2, 0.05, l / 2, 0], kar(c, 0.6)); } const m = Math.round(l / 0.75); for (let j = 0; j <= m; j++) { const t = j / m, s = (k) => [p[0] + d[0] * k, p[1] + d[1] * k, p[2] + (q2[2] - p[2]) * k], a = s(Math.max(0, t - 0.018 / l)), b = s(Math.min(1, t + 0.018 / l)); for (let i = 0; i < N; i++) S.b("hsdBoya").dort(C(a, i, 1.06), C(a, i + 1, 1.06), C(b, i + 1, 1.06), C(b, i, 1.06), [0, 0, 0, 0.05, 0.02, 0.05, 0.02, 0], kar(c, 0.62)); } };
    oluk(W(A0 + 0.05, SB + 0.05, HB + 0.03), W(A1 + 0.02, SB + 0.17, HB - 0.06), R.oluk, 0.085); oluk(W(A1 - 0.02, 1.56, 3.7), W(A2 + 0.05, 1.91, 3.6), R.beyaz, 0.1);
    // Sundurma: direkler, kiriş, dalgalı perde sacı
    const c = R.yesilK; for (const a of [4.14, 6.5]) { const p = W(a, 1.4, 0); S.kutu("hsdBoya", [p[0], p[1]], t0, p[2], 0.075, 0.075, a < 5 ? 3.5 : 3.42, c); } for (const [p, q2] of [[W(4.1, 1.4, 3.42), W(6.55, 1.4, 3.42)], [W(6.5, 0, 3.4), W(6.5, 1.4, 3.4)], [W(4.14, 0, 3.4), W(4.14, 1.4, 3.4)]]) cubuk(S, "hsdBoya", p, q2, 0.045, c, 4); cubuk(S, "hsdBoya", W(6.68, 1.5, 0), W(6.68, 1.5, 3.55), 0.05, kar(c, 1.1), 10);
    { const n = 40; for (let i = 0; i < n; i++) { const a = A1 + ((A2 - A1) * i) / n, b = A1 + ((A2 - A1) * (i + 1)) / n, bb = (x) => 1.48 + (0.33 * (x - A1)) / (A2 - A1), hh = (x) => 3.62 - (0.1 * (x - A1)) / (A2 - A1), w = (x) => hh(x) - 0.2 - 0.02 * Math.sin(x * 34); for (const s of [0, 1]) { const V = [W(a, bb(a), w(a)), W(b, bb(b), w(b)), W(b, bb(b), hh(b)), W(a, bb(a), hh(a))]; Lm.dort(...(s ? [V[1], V[0], V[3], V[2]] : V), [0, 0, 0.1, 0, 0.1, 0.05, 0, 0.05], kar(R.ahsap, s ? 0.6 : 1.15)); } } }
    S.torna("hsdBoya", P(A0 + 0.12, SR), [[0.07, 0], [0.09, 0.03], [0.04, 0.09], [0.07, 0.15], [0.07, 0.19], [0.02, 0.25], [0.035, 0.3], [0.006, 0.37]].map(([a, h]) => [a, g + HR + 0.1 + h]), 14, R.altin);
  }
  /* ---------- Masa, zemin ve çevredeki duvarlar ---------- */
  function cevre() {
    const M = hat([4.45, 2.28], [6.62, 2.28]), k = "hsdBeyaz"; for (const [a0, a1] of [[4.68, 4.97], [6.16, 6.47]]) for (const H of [[[a0, 2.28], [a1, 2.28]], [[a1, 2.28], [a1, 1.5]], [[a1, 1.5], [a0, 1.5]], [[a0, 1.5], [a0, 2.28]]]) { const m = hat(...H); pano(k, m, D4(0, m.l, 0, 0.98), 0, R.bir, (u, h) => [u / 1.3, h / 1.3]); } kutu("hsdMermer", M, 1.085, 0.97, 2.17, 0.085, -0.85, 0.06, R.mermer[0]);
    kutu("hsdMermer", hat([4.15, 1.42], [6.62, 1.42]), 1.235, -0.1, 2.47, 0.135, -1.44, 0, kar(R.mermer[1], 0.95)); doseme(Y("Parke"), W, -4.6, 8.5, -4.6, 4.9, (a, b) => 0.0 - 0.02 * Math.max(0, -a) * 0.3, 4, [1.22, 1.06, 0.84], 1);
    // Arkadaki ve sağdaki bitişik yapıların görünen yüzleri
    const A = hat([-0.1, -3.98], [7, -3.98]); pano("hsdSiva", A, D4(0, 2, 4.25, 9.4), 0.0, R.pembe); pano("hsdSiva", A, D4(2, 6.5, 4.25, 9.4), 0.01, R.gri); cubuk(S, "hsdBoya", A(1.75, 4.3, 0.09), A(1.75, 9.4, 0.09), 0.06, R.boru, 8);
    const B = hat([6.72, 0.12], [9.4, 0.12]), D2 = hat([6.72, -4.07], [6.72, 0.12]); pano("hsdSiva", D2, D4(0, D2.l, 2.6, 9.4), 0, R.siva); pano("hsdSiva", B, D4(0, B.l, 0.95, 9.4), 0, R.siva); pano("hsdTas", B, D4(0, B.l, -0.2, 0.95), 0.03, renk("#b3aa9d")); cubuk(S, "hsdBoya", B(0.32, 0, 0.1), B(0.32, 9.4, 0.1), 0.055, R.boru, 8);
    { const x = 1.35, h = 1.35; pano("hsdCamK", B, D4(x - 0.5, x + 0.5, h, h + 1.25), 0.012); for (const e of [-1, 1]) kutu("hsdBoya", B, x + e * 0.5, h, 0.07, 1.25, 0, 0.05, R.beyaz); for (const y of [h, h + 1.2]) kutu("hsdBoya", B, x, y, 1.07, 0.07, 0, 0.05, R.beyaz); for (let i = 0; i <= 8; i++) { const u = x - 0.58 + i * 0.145; let p = null; for (let j = 0; j <= 6; j++) { const t = j / 6, q = B(u, h - 0.1 + t * 1.45, 0.1 + 0.22 * Math.sin(Math.PI * Math.min(1, t * 1.25)) ** 0.8 * (t < 0.8 ? 1 : 0.6)); if (p) cubuk(S, "hsdBoya", p, q, 0.008, R.sac, 4); p = q; } } }
  }
  o.yap = () => { const bos = (x, y) => { const [a, b] = ab(x, y); return a > -9 && a < 9 && b > -7 && b < 8; }; aralikAc(S, o, bos); bosalt(S, o, [[-9, 9, -7, 8]]); uzun(); dar(); cati(); cevre(); };
  // Çevre (30. tur): yalnız fotoğraflarda görülen parçalar
  renkAyar(o, { hsdKaro: [1.375, 1.375, 1.188] }); // 31. tur: fotoğraftan ölçülen renk
  return cevre30(S, o, (A) => {
    // Açık gri kilitli parke, duvar dibinde ot, sağda bahçeden taşan sarmaşık
    A.serit("Parke", P(-4.9, 2.7), P(8.9, 2.7), 4.8, { ust: 0.035, c: [2.3, 2.12, 1.9] }); A.serit("Parke", P(-2.6, -3.9), P(-2.6, 0.3), 4.6, { ust: 0.035, c: [2.3, 2.12, 1.9] });
    for (const a of [0.8, 2.6, 4.1]) A.cali(P(a, 0.16), { R: 0.12, H: 0.2, n: 60, b: 0.035, K: YES.acik }); A.cali(P(8.7, 0.2), { R: 0.6, H: 2.2, n: 900, b: 0.085, K: YES.acik });
  });
}
