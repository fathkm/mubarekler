// DEDEBABA TÜRBESİ (Afşin, Kahramanmaraş): kare gövdeli taş türbe; kırmızı boyalı kabartma derzler, beton saçak, alçak sekizgen kasnak ve açık renkli dilimli kubbe.
// Dayanak: Commons'taki tek serbest fotoğraf (ön yüzden). Kamera yaklaşık 1,4 piksel hatayla çözüldü; ölçek kapıdan (2 m) alındı, yüz 9,2 m çıktı.
// Haritada yapının izi yok, yeri kayıt noktasıdır. Ön yüzün kuzeye baktığı, arkadaki binanın ve soldaki yolun haritayla karşılaştırılmasından çıkarıldı. Yan ve arka yüzler ön yüz gibi yaklaşık; içerisi fotoğrafta yok.
// Yerel eksen: (0,0) kapının önü, u bakana göre sağa, d dışarı, h zeminden metre.
import { rasgele, tuval, doku } from "./dokular.js";
import { cubuk } from "./hudayi.js";
import { takim, dikis } from "./tahir-zuhre-orgu.js";
import { T_ } from "./fatma-hanim-ortak.js";
import { kar, PI, levhaM } from "./cimcime-ortak.js";
import { soMalzeme } from "./surici-orgu.js";
import { kufekiM, kufekiT } from "./pasa-ortak.js";
import { yonV } from "./dort-turbe-ortak.js";
import { Mt } from "./bursevi-hayrani-doku.js";
import { cepheM, yolCubuk } from "./bulut-k-ortak.js";
import { mezarTakim } from "./bulut-k-mezar.js";
import { almasik, yuzN } from "./bulut-k-almasik.js";
import { molozTakim, kemerP } from "./bulut-k-moloz.js";
import { kis, dg, UV, dikMi, yeriAc } from "./bulut-k-kur.js";
import { cevre as cevre30 } from "./bulut-c-cevre.js";

const AZ = 358, X0 = -4.35, X1 = 4.82, D = 9.17, HE = 4.66, HS = 4.98, A8 = 3.72, H8 = 5.98, HT = 8.5, YU = [-1.42, 0.7];
const R = { tas: T_(["#8f7a65", "#87725e", "#97816b", "#8c7764", "#9a8570", "#836f5d", "#937e68"]), derz: T_(["#774b43"])[0], harc: T_(["#5c4838"])[0], bet: T_(["#a9a291", "#b6af9e"]), betK: T_(["#7d776a"])[0], kas: T_(["#a39a86"])[0], kub: T_(["#d3d5d0"])[0], dem: T_(["#6a7178"])[0], demK: T_(["#4d545b"])[0], cam: T_(["#1c2a2c"])[0], alt: T_(["#c9a94c"])[0], cer: T_(["#c3c7cb"])[0], esik: T_(["#55585c"])[0], tug: T_(["#a98a80", "#9d7e74", "#b4968b", "#94766d", "#ae8f84"]), bor: T_(["#a87a6d"])[0], kara: T_(["#23272b"])[0], boru: T_(["#b9b4a8"])[0], altin: T_(["#8d7a45"])[0] };
const Y3 = (x, s, w, a, b, f) => { x.font = f; x.save(); x.translate(a, b); x.scale(w / x.measureText(s).width, 1); x.fillText(s, 0, 0); x.restore(); };
const tabT = () => { const [c, x] = tuval(1600, 340); x.fillStyle = "#1f3f97"; x.fillRect(0, 0, 1600, 340); x.strokeStyle = "#c8cfdd"; x.lineWidth = 14; x.strokeRect(7, 7, 1586, 326); x.fillStyle = "#e9ecf0"; x.textAlign = "center"; x.textBaseline = "middle"; Y3(x, "DEDEBABA TÜRBESİ", 1490, 800, 182, "700 250px 'Arial Narrow', Arial, 'DejaVu Sans', sans-serif"); return c; };
const besT = () => { const [c, x] = tuval(900, 300); x.fillStyle = "#2c3634"; x.fillRect(0, 0, 900, 300); x.strokeStyle = "#8d7a45"; x.lineWidth = 10; x.strokeRect(10, 10, 880, 280); x.fillStyle = "#c2a862"; x.textAlign = "center"; x.textBaseline = "middle"; x.direction = "rtl"; Y3(x, "بسم الله الرحمن الرحيم", 790, 450, 150, '700 150px Amiri, "Traditional Arabic", serif'); return c; };
const malz = (cep) => soMalzeme("ddeb", cep, 3901, (Y) => ({ ddebTas: kufekiM(doku(Y(kufekiT(3903, 3)), { tam: true })), ddebTabela: levhaM(tabT(), cep, { roughness: 0.5 }), ddebBesmele: levhaM(besT(), cep, { roughness: 0.6 }), ddebDerz: Mt({ roughness: 0.95 }), ddebDemir: Mt({ roughness: 0.45, metalness: 0.4 }), ddebSac: Mt({ roughness: 0.42, metalness: 0.35 }) }));

export function dedebaba(S) {
  const cep = !!S.cep, r = rasgele(3905), g = S.ham(0, 6) + 0.05, c0 = (X0 + X1) / 2, O0 = (() => { const q = cepheM([0, 0], AZ, 0).q(c0, -D / 2); return [-q[0], -q[1]]; })(), M = cepheM(O0, AZ, g), Q = M.q, ters = M.ters, Wp = (u, d, h) => M(u, h, d), orta = Q(c0, -D / 2);
  const yapi = (u, d, e = 0) => u > X0 - e && u < X1 + e && d < e && d > -D - e, tugla = (u, d) => (u > X0 - 2.4 && u < X1 + 2.4 && d < 2.35 && d > -D - 2.4) || (u > YU[0] - 0.16 && u < YU[1] + 0.16 && d >= 2.3 && d < 11.5);
  const o = {
    C: orta, g, W: (x, y, h) => [x, y, g + h], F: 0, T: (x, y) => [x, y], merkez: orta, yari: 7, on: yonV(AZ), tepe: 8.6, alttan: 1, vakit: "ogle", hedefKay: [0, 0], engeller: [], insanOto: 0, icMalzeme: () => malz(cep), yama: { m: orta, y: 26 }, yayDar: [-4, 4],
    yer: (x, y, h) => { const [u, d] = ters(x, y), e = Math.max(X0 - 5 - u, u - X1 - 5, d - 12, -D - 3 - d, 0); return g - 0.05 + (h - g + 0.05) * kis(e / 5); },
    serbest: (x, y) => (yapi(...ters(x, y), 0.35) ? false : undefined), dolu: [[Q(X0, 0), Q(X1, 0), Q(X1, -D), Q(X0, -D)]], alan: [["cim", [Q(X0 - 6, 11), Q(X1 + 6, 11), Q(X1 + 6, -D - 4), Q(X0 - 6, -D - 4)]]],
    agac: [], sil: () => false, yuru: [...Q(-9, 13), ...Q(9, 13)]
  };
  o.bakisSec = () => { const k = dikMi(); o.bakis = { u: yonV(AZ + (k ? 15 : 12)), e: 0.03, d: k ? 24.2 : 18.5 }; o.yayDar = k ? [-4, 0] : [-4, 4]; }; o.bakisSec();
  o.ziyaret = () => [
    { yol: [Wp(-3.2, 12.5, 1.7), Wp(-1.4, 10.5, 1.7)], bak: M(0.2, 3.6, 0), ad: "Dedebaba Türbesi", yazi: "Afşin’deki bu kare planlı taş türbenin yapım tarihi kesin değildir: Kaynağa göre bir yayında Selçuklu eseri sayılır, bir başkasında 1480-1500 yılları arası verilir. Fotoğrafta yalnız kapılı yüz görünür; yan ve arka yüzler benzer örgüyle yaklaşık çizildi." },
    { yol: [Wp(-1.4, 10.5, 1.7), Wp(-0.6, 6, 1.6), Wp(-0.2, 2.9, 1.55)], bak: M(-0.05, 1.7, 0), ad: "Kapı", yazi: "Yöre anlatısına göre asıl adı Hüseyin’dir; Ashâb-ı Kehf Külliyesi yapılırken develerle taş taşıdığı için Deveci Baba diye anılmıştır. Kapının üstünde besmele vardır; mavi levhanın yazısı fotoğrafta okunmadığından boş bırakıldı. İçerinin fotoğrafı olmadığı için ziyaret kapıda biter. Burada bir Fâtiha okunur." }
  ];
  o.insan = () => [];
  const T = takim(S, "ddeb", { r, L: R.tas, dz: R.derz }), { Y, pano, yanlar, sec } = T, { bx } = almasik(S, T, { tas: R.tas, tugla: R.tas, harc: R.derz }), X = molozTakim(S, T, { on: "ddeb" }), Z = mezarTakim(S, "ddeb", M, T);
  o.yap = () => { yeriAc(S, o, { bos: (x, y) => { const q = ters(x, y); return yapi(...q, 0.1) || tugla(...q); }, agacsiz: (x, y) => { const [u, d] = ters(x, y); return yapi(u, d, 2.4) || (d > 1.5 && d < 36 && u > -11 && u < 12); }, kisa: (x, y) => { const [u, d] = ters(x, y); return Math.abs(u) < 14 && d > -14 && d < 14; }, boy: 0.25 }); govde(); kapi(); cati(); cevre(); cevre30Yap(); };
  function cevre30Yap() { // 30. tur: fotoğraftaki çevre
    const K30 = { ...o, P: Q, ab: ters, g }, kahve = T_(["#4f453c", "#5c5147", "#43392f"]);
    cevre30(S, K30, { agac: [["ihlamur", 6.4, 1.9, 1.55], ["karacam", -6.2, 2.6, 1.05], ["karacam", -8.6, -1.6, 1.15], ["karacam", -9.5, -9, 1.1]] });
  }
  const KO = [[X0, 0], [X1, 0], [X1, -D], [X0, -D]], F = (s, h, k = 0) => M(s, h, k), K0 = [-0.53, 0.41, 0.06, 2.02];
  function govde() {
    for (let i = 0; i < 4; i++) { const N = yuzN(M, KO[i], KO[(i + 1) % 4]), l = N.l, P = dg(0, l, -0.3, HE), delik = i ? [] : [dg(K0[0] - X0, K0[1] - X0, K0[2], K0[3])]; orgu(N, l, P, delik, i); }
  }
  // Sıraları hafif dalgalı iri taşlar; derzlerin üstünden ince kırmızı kabartma şerit geçer
  function orgu(N, l, P, delik, i) {
    pano("ddebHarc", N, P, -0.004, R.harc, undefined, delik); const ys = [-0.1]; while (ys.at(-1) < HE - 0.5) ys.push(ys.at(-1) + 0.27 + r() * 0.15); ys.push(HE); const f = ys.map(() => [r() * 6, r() * 6, 0.02 + r() * 0.022]), Yh = (j, s) => (j === 0 || j === ys.length - 1 ? ys[j] : ys[j] + f[j][2] * (Math.sin(s * 1.7 + f[j][0]) + Math.sin(s * 4.1 + f[j][1]))), D = delik[0] && [delik[0][0][0], delik[0][1][0], delik[0][0][1], delik[0][2][1]];
    for (let j = 0; j < ys.length - 1; j++) { const ic = D && ys[j + 1] > D[2] + 0.03 && ys[j] < D[3] - 0.03, L = ic ? [[0, D[0]], [D[1], l]] : [[0, l]]; for (const [a, b] of L) { const K = [a]; while (K.at(-1) < b - 0.95) K.push(K.at(-1) + (cep ? 0.6 : 0.3) + r() * 0.42); if (b - K.at(-1) > 0.75) K.push((K.at(-1) + b) / 2); K.push(b); const eg = K.map((_, n) => (n && n < K.length - 1 ? (r() - 0.5) * 0.09 : 0));
        for (let n = 0; n < K.length - 1; n++) { const e = 0.014, x0 = K[n] - eg[n] + e, x1 = K[n + 1] - eg[n + 1] + e * -1, x2 = K[n + 1] + eg[n + 1] - e, x3 = K[n] + eg[n] + e, m0 = (x0 + x1) / 2, m1 = (x2 + x3) / 2, u = 0.045, V = [[x0 + u, Yh(j, x0) + e], [m0, Yh(j, m0) + e], [x1 - u, Yh(j, x1) + e], [x1, Yh(j, x1) + e + u], [x2, Yh(j + 1, x2) - e - u], [x2 - u, Yh(j + 1, x2) - e], [m1, Yh(j + 1, m1) - e], [x3 + u, Yh(j + 1, x3) - e], [x3, Yh(j + 1, x3) - e - u], [x0, Yh(j, x0) + e + u]]; X.cokgen("Tas", N, V, 0.005 + r() * 0.012, 0, kar(sec(R.tas), 0.88 + r() * 0.24));
          if (n) cubuk(S, "ddebDerz", N(K[n] - eg[n], Yh(j, K[n]), 0.012), N(K[n] + eg[n], Yh(j + 1, K[n]), 0.012), 0.011, kar(R.derz, 0.85 + r() * 0.3), 5); }
        if (j) { const m = Math.ceil((b - a) / (cep ? 0.8 : 0.35)); for (let n = 0; n < m; n++) { const s0 = a + ((b - a) * n) / m, s1 = a + ((b - a) * (n + 1)) / m; cubuk(S, "ddebDerz", N(s0, Yh(j, s0), 0.012), N(s1, Yh(j, s1), 0.012), 0.011, kar(R.derz, 0.85 + r() * 0.3), 5); } } } }
    void i;
  }
  function kapi() {
    const E = dg(...K0), k = -0.1; yanlar("ddebTas", F, [...E, E[0]].reverse(), 0, k - 0.05, R.dem); pano("ddebCam", F, E, k - 0.04, R.cam); const [a, b, c, d] = K0, q = (x0, x1, y0, y1, z, e = R.dem) => bx("Demir", F, x0, x1, y0, y1, k - 0.03, k + z, e);
    q(a, a + 0.09, c, d, 0.04); q(b - 0.09, b, c, d, 0.04); q(a, b, d - 0.08, d, 0.04); q(a, b, c, c + 0.1, 0.04); q(a + 0.1, a + 0.18, c + 0.11, d - 0.09, 0.02, R.demK); q(b - 0.18, b - 0.1, c + 0.11, d - 0.09, 0.02, R.demK); q(a + 0.1, b - 0.1, c + 0.11, c + 0.2, 0.02, R.demK);
    const x0 = a + 0.18, x1 = b - 0.18, m = (x0 + x1) / 2, w = (x1 - x0) / 2, hy = 1.55, U = kemerP(m, w, hy, hy, w, 18); const ust = U.slice(2), dol = [[x0, hy], ...[...ust].reverse(), [x1, hy], [x1, d - 0.09], [x0, d - 0.09]]; void dol; for (let i = 0; i < 18; i++) { const f0 = (i / 18) * PI, f1 = ((i + 1) / 18) * PI, p = (f) => [m - Math.cos(f) * w, hy + Math.sin(f) * w]; const [A, B] = [p(f0), p(f1)]; pano("ddebDemir", F, [A, B, [B[0], d - 0.08], [A[0], d - 0.08]], k - 0.005, R.demK); }
    yolCubuk(S, "ddebDemir", F, Array.from({ length: 19 }, (_, i) => { const f = (i / 18) * PI; return [m - Math.cos(f) * w, hy + Math.sin(f) * w]; }), k, 0.012, R.altin, 5); for (const y of [-1, 1]) yolCubuk(S, "ddebDemir", F, Array.from({ length: 11 }, (_, i) => { const f = (i / 10) * PI * 0.5; return [m + y * (w - Math.sin(f) * w * 0.62), hy - 0.26 + Math.cos(PI / 2 - f) * 0 + (1 - Math.cos(f)) * -0.0 + Math.cos(f) * 0.26]; }), k, 0.012, R.altin, 5);
    for (const [p, s] of [[1.28, 0.022], [0.44, 0.022]]) q(x0, x1, p, p + s * 1.6, 0.005, R.altin); for (const y of [-1, 1]) q(m + y * w * 0.38 - 0.018, m + y * w * 0.38 + 0.018, 0.47, 1.28, 0.005, R.altin); q(m - 0.015, m + 0.015, 0.26, 0.44, 0.005, R.altin);
    bx("Demir", F, b - 0.075, b - 0.035, 0.95, 1.27, k + 0.04, k + 0.055, R.alt); cubuk(S, "ddebDemir", F(b - 0.055, 1.15, k + 0.09), F(b - 0.17, 1.15, k + 0.09), 0.011, R.alt, 6); cubuk(S, "ddebDemir", F(b - 0.055, 1.15, k + 0.05), F(b - 0.055, 1.15, k + 0.095), 0.011, R.alt, 6);
    Z.blok("Tas", a - 0.12, b + 0.44, -0.05, 0.3, -0.05, 0.075, R.esik);
    const lev = (ad, x, y, z, t, e, c) => { bx("Demir", F, x, y, z, t, 0.02, e, c); Y(ad).dort(F(x + 0.02, z + 0.02, e + 0.003), F(y - 0.02, z + 0.02, e + 0.003), F(y - 0.02, t - 0.02, e + 0.003), F(x + 0.02, t - 0.02, e + 0.003), UV, [1, 1, 1]); }; lev("Besmele", -0.65, 0.49, 2.04, 2.42, 0.06, R.demK);
    // Mavi bilgi levhası: yazısı okunmuyor, yüzü boş
    bx("Demir", F, -0.68, 0.67, 2.45, 4.57, 0.02, 0.1, R.cer); bx("Duz", F, -0.62, 0.61, 2.51, 4.51, 0.1, 0.103, T_(["#3c60ae"])[0]); cubuk(S, "ddebDemir", F(0.85, 0.08, 0.05), F(0.85, 2.42, 0.05), 0.018, R.boru, 6); bx("Duz", F, 0.79, 0.91, 2.38, 2.52, 0.02, 0.08, R.cer);
  }
  function cati() {
    const e = 0.62; Z.blok("Beton", X0 - e, X1 + e, -D - e, e, HE + 0.02, HS, R.bet[0]); Z.blok("Beton", X0 - e - 0.03, X1 + e + 0.03, -D - e - 0.03, e + 0.03, HS - 0.07, HS, R.bet[1]); for (const n of [0]) void n; Y("Beton").dort(M(X0 - e, HE + 0.02, -D - e), M(X1 + e, HE + 0.02, -D - e), M(X1 + e, HE + 0.02, e), M(X0 - e, HE + 0.02, e), UV, R.betK);
    // Sekizgen kasnak ve ince saçağı
    const c = [c0, -D / 2], k8 = (a) => Array.from({ length: 8 }, (_, i) => { const f = PI / 8 + (i * PI) / 4, q = a / Math.cos(PI / 8); return [c[0] + Math.sin(f) * q, c[1] + Math.cos(f) * q]; }), W8 = k8(A8 - 0.2), S8 = k8(A8), K8 = k8(3.2); for (let i = 0; i < 8; i++) { const j = (i + 1) % 8, N = yuzN(M, W8[i], W8[j]); X.duvar(N, { P: dg(0, N.l, HS - 0.05, H8 - 0.1), tas: T_(["#978b75", "#a3977f", "#8b806b"]), tugla: R.tas, harc: R.kas, boy: [0.2, 0.3], en: [0.3, 0.6], duz: -0.1 }); const v = (p, h) => M(p[0], h, p[1]); Y("Beton").dort(v(S8[i], H8 - 0.12), v(S8[j], H8 - 0.12), v(S8[j], H8), v(S8[i], H8), UV, R.bet[0]); Y("Beton").dort(v(W8[i], H8 - 0.12), v(W8[j], H8 - 0.12), v(S8[j], H8 - 0.12), v(S8[i], H8 - 0.12), UV, R.betK); Y("Beton").dort(v(S8[i], H8), v(S8[j], H8), v(K8[j], H8 + 0.2), v(K8[i], H8 + 0.2), UV, R.bet[1]); }
    const R0 = 3.42, hm = HT - R0, P = []; for (let i = 0; i <= 18; i++) { const h = H8 + 0.12 + ((HT - H8 - 0.12) * Math.sin((i / 18) * (PI / 2))); P.push([Math.max(0.02, Math.sqrt(Math.max(0, R0 * R0 - (h - hm) ** 2))), g + h]); } S.torna("ddebSac", orta, P, cep ? 36 : 72, R.kub, 9, 0.4); dikis(S, "ddebSac", orta, P, 24, kar(R.kub, 0.86), { q: 0.028 }); Z.sil("Demir", c0, -D / 2, [[0.1, HT - 0.03], [0.05, HT + 0.08], [0.09, HT + 0.17], [0.03, HT + 0.27], [0.005, HT + 0.5]], R.dem, 12);
    // Saçağın üstündeki tabela
    const N = (s, h, k = 0) => M(s, h, 0.42 + k); bx("Demir", N, -2.05, 2.02, 5.06, 5.98, -0.1, 0, R.cer); Y("Tabela").dort(N(-2.04, 5.07, 0.004), N(2.01, 5.07, 0.004), N(2.01, 5.97, 0.004), N(-2.04, 5.97, 0.004), UV, [1, 1, 1]); for (const u of [-1.7, -0.6, 0.6, 1.7]) { bx("Demir", N, u - 0.02, u + 0.02, HS, 5.9, -0.14, -0.1, R.demK); cubuk(S, "ddebDemir", N(u, 5.7, -0.12), N(u, HS, -0.9), 0.02, R.demK, 5); }
  }
  function cevre() {
    // Tuğla renkli kilit taşı yürüyüş yolu ve bordürleri
    const a = 0.2, b = 0.1, F2 = Y("Beton"), ser = (u0, u1, d0, d1) => { Y("Harc").dort(M(u0, -0.008, d1), M(u1, -0.008, d1), M(u1, -0.008, d0), M(u0, -0.008, d0), UV, kar(R.derz, 0.8)); const m = cep ? 2 : 1; for (let i = 0, d = d0; d < d1 - 0.02; i++, d += b * m) for (let u = u0 - (i % 2) * a * 0.5 * m; u < u1; u += a * m) { const x0 = Math.max(u0, u) + 0.004, x1 = Math.min(u1, u + a * m) - 0.004; if (x1 - x0 < 0.02 || yapi((x0 + x1) / 2, d + 0.05, -0.05)) continue; F2.dort(M(x0, 0, d + b * m - 0.004), M(x1, 0, d + b * m - 0.004), M(x1, 0, d + 0.004), M(x0, 0, d + 0.004), [0, 0, 0.2, 0, 0.2, 0.1, 0, 0.1], kar(sec(R.tug), 0.85 + r() * 0.2)); } };
    const y0 = X0 - 2.2, y1 = X1 + 2.2, z0 = -D - 2.2, z1 = 2.2; ser(y0, y1, 0, z1); ser(y0, X0, z0, 0); ser(X1, y1, z0, 0); ser(X0, X1, z0, -D); ser(YU[0], YU[1], z1, 11.4);
    const br = (u0, u1, d0, d1) => { const boyu = u1 - u0 > d1 - d0, l = boyu ? u1 - u0 : d1 - d0, n = Math.round(l / 0.5); for (let i = 0; i < n; i++) { const p = (i / n) * l + 0.004, q = ((i + 1) / n) * l - 0.004; Z.blok("Beton", ...(boyu ? [u0 + p, u0 + q, d0, d1] : [u0, u1, d0 + p, d0 + q]), -0.1, 0.07, kar(R.bor, 0.9 + r() * 0.16)); } }, w = 0.12; br(y0, YU[0] - w, z1, z1 + w); br(YU[1] + w, y1, z1, z1 + w); br(YU[0] - w, YU[0], z1, 11.4); br(YU[1], YU[1] + w, z1, 11.4); br(y0 - w, y0, z0, z1 + w); br(y1, y1 + w, z0, z1 + w); br(y0, y1, z0 - w, z0);
    // Yerdeki iki ışıldak
    for (const [u, d] of [[-3.95, 2.75], [4.1, 2.9]]) { cubuk(S, "ddebDemir", M(u, -0.05, d), M(u, 0.2, d), 0.025, R.kara, 6); Z.blok("Demir", u - 0.27, u + 0.27, d - 0.12, d + 0.12, 0.2, 0.52, R.kara); }
  }
  return o;
}
