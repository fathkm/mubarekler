// MEHMET ZENGİ (Kayseri): L planlı, koyu kesme taştan, düz çatılı türbe; batı yüzünde kademeli silmelerle çevrili, geçme taşlı kapı.
// Dayanak: Commons'taki iki serbest fotoğraf (kuzeybatı köşesi ve kapının önü). İki kamera birlikte 1 pikselin altında, haritadaki L iz üstünde çözüldü.
// Güney ve doğu yüzleri, L'nin iç köşesi ve çatının üstü fotoğraflarda görünmüyor: sade ve yaklaşık. Kuzey yüzünün sol yarısı ağaçların arkasında. İçi yok; ziyaret kapıda biter.
// Yerel eksen: (0,0) batı yüzünün ortası, u batıdan bakana göre sağa (güney), d dışarı (batı), h dıştaki çimenden metre; iç avlu GN.
import { rasgele, doku, tuval } from "./dokular.js";
import { cubuk } from "./hudayi.js";
import { takim } from "./tahir-zuhre-orgu.js";
import { ayikla, T_ } from "./fatma-hanim-ortak.js";
import { kar, PI, aralikAc, levhaM } from "./cimcime-ortak.js";
import { soMalzeme } from "./surici-orgu.js";
import { ot } from "./uc-kumbetler-orgu.js";
import { kufekiM } from "./pasa-ortak.js";
import { yonV } from "./dort-turbe-ortak.js";
import { Mt } from "./bursevi-hayrani-doku.js";
import { cepheM } from "./bulut-k-ortak.js";
import { almasik, yuzN } from "./bulut-k-almasik.js";
import { molozTakim } from "./bulut-k-moloz.js";
import { cali as cali30, cevre as cevre30, otsuz as otsuz30 } from "./bulut-c-cevre.js";

const AZ = 271.9, O0 = [-7.35, 3.0], GN = -0.4, HT = 5.04, HC = 5.31, L0 = -4.41, L1 = 4.4, U2 = 12.1, DN = -5.4, DE = -13;
const DU = [[L0 - 3.3, -13.5], [L0 - 3.3, 2.75], [-2.6, 2.75]]; // bahçe duvarı
const R = { tas: T_(["#746e68", "#7a736c", "#6b6560", "#80786f", "#716b65", "#857c73", "#68625d", "#776f68"]), acik: T_(["#757370", "#7e7b77", "#6f6c6a"]), harc: T_(["#57514c"])[0], sil: T_(["#7a726a", "#726b64", "#82786e"]), met: T_(["#939c9f", "#8a9295"]), yes: T_(["#54795a"])[0], ak: T_(["#e2e3e2"])[0], koyu: T_(["#1c1b1c"])[0], dem: T_(["#33332f"])[0], duv: T_(["#7c7d7a", "#8a8a85", "#70716f"]), ot: T_(["#5f7a3c", "#4b6a30", "#7b9350"]) };
// Kaba, gözenekli volkan taşı
const tasT = () => { const n = 1024, [c, x] = tuval(n), r = rasgele(2511); x.fillStyle = "#e0dcd8"; x.fillRect(0, 0, n, n); for (let i = 0; i < 300; i++) { const X = r() * n, Y = r() * n, q = 20 + r() * 120, k = r() < 0.5 ? "255,246,236" : "96,88,86"; for (const a of [-n, 0, n]) for (const b of [-n, 0, n]) { if (X + a + q < 0 || X + a - q > n || Y + b + q < 0 || Y + b - q > n) continue; const g = x.createRadialGradient(X + a, Y + b, 0, X + a, Y + b, q); g.addColorStop(0, `rgba(${k},${0.1 + r() * 0.16})`); g.addColorStop(1, `rgba(${k},0)`); x.fillStyle = g; x.fillRect(X + a - q, Y + b - q, 2 * q, 2 * q); } } for (let i = 0; i < 60000; i++) { const q = 0.6 + r() ** 9 * 6; x.fillStyle = r() < 0.6 ? `rgba(48,42,40,${0.08 + r() * 0.3})` : `rgba(255,248,240,${0.12 + r() * 0.34})`; x.beginPath(); x.ellipse(r() * n, r() * n, q, q * (0.5 + r() * 0.5), r() * 3, 0, 7); x.fill(); } return c; };
// Kapı alınlığı: üstte dalgalı derzli üç taş, altta birbirine geçen palmet biçimli taşlar (1,48 x 0,81 m)
const gecT = () => { const w = 1480, h = 810, [c, x] = tuval(w, h), r = rasgele(2513), S = 1480 / 275, X = (p) => (p - 185) * S, Y = (p) => ((p - 262) / 151) * h; x.fillStyle = "#766a63"; x.fillRect(0, 0, w, h);
  const cz = (P, f) => { x.beginPath(); P.forEach((p, i) => (i ? x.lineTo(X(p[0]), Y(p[1])) : x.moveTo(X(p[0]), Y(p[1])))); if (f) { x.closePath(); x.fillStyle = f; x.fill(); } x.strokeStyle = "#2f2a29"; x.lineWidth = 7; x.lineJoin = "round"; x.stroke(); };
  const dal = (a, y0 = 266, y1 = 332) => Array.from({ length: 15 }, (_, i) => { const t = i / 14; return [a + 7 * Math.sin(t * 2 * PI), y0 + (y1 - y0) * t]; });
  x.fillStyle = "#6b635d"; x.beginPath(); { const A = dal(222), B = dal(430).reverse(); [...A, ...B].forEach((p, i) => (i ? x.lineTo(X(p[0]), Y(p[1])) : x.moveTo(X(p[0]), Y(p[1])))); x.fill(); } for (const a of [222, 291, 357, 430]) cz(dal(a)); cz([[212, 266], [440, 266]]); cz([[185, 333], [460, 333]]); cz([[185, 413], [460, 413]]);
  const PR = [[28, 413], [25, 398], [15, 388], [20, 376], [12, 364], [13, 354], [4, 346], [0, 338]]; for (const m of [240, 299, 357, 415]) cz([...PR.map(([a, y]) => [m - a, y]), ...[...PR].reverse().map(([a, y]) => [m + a, y])], "#6a615a"); x.strokeStyle = "#2f2a29";
  for (let i = 0; i < 30000; i++) { const q = 0.7 + r() ** 9 * 6; x.fillStyle = r() < 0.6 ? `rgba(34,28,28,${0.12 + r() * 0.3})` : `rgba(230,220,210,${0.08 + r() * 0.2})`; x.beginPath(); x.ellipse(r() * w, r() * h, q, q * 0.7, r() * 3, 0, 7); x.fill(); } return c; };
const levT = () => { const [c, x] = tuval(1024, 760); x.fillStyle = "#e6e9ec"; x.fillRect(0, 0, 1024, 760); x.strokeStyle = "#b9c0c6"; x.lineWidth = 4; x.strokeRect(48, 48, 928, 664); x.fillStyle = "#0e1114"; x.textAlign = "center"; x.textBaseline = "middle"; const y = (t, h, f) => { x.font = f; const w = x.measureText(t).width; x.save(); x.translate(512, h); x.scale(Math.min(1, 850 / w), 1); x.fillText(t, 0, 0); x.restore(); }; y("MEHMET ZENGİ (EMİRZADE MEHMET) TÜRBESİ", 176, "600 46px 'Arial Narrow', Arial, sans-serif"); y("1345 yılında yaptırılmıştır. L planlı olarak inşa edilmiştir.", 266, "600 44px 'Arial Narrow', Arial, sans-serif"); y("Mehmet Zengi (Emirzade Mehmet) Türbesi (Mausoleum)", 442, "italic 600 40px 'Arial Narrow', Arial, sans-serif"); y("It was build in 1345 in the L style.", 540, "600 44px 'Arial Narrow', Arial, sans-serif"); for (const a of [30, 994]) for (const b of [30, 730]) { x.fillStyle = "#6a6f74"; x.beginPath(); x.arc(a, b, 11, 0, 7); x.fill(); } return c; };
const malz = (cep) => soMalzeme("mze", cep, 2501, (Y) => ({ mzeTas: kufekiM(doku(Y(tasT()), { tam: true })), mzeGecme: levhaM(gecT(), cep, { roughness: 0.95 }), mzeLevha: levhaM(levT(), cep, { roughness: 0.5 }), mzeMet: Mt({ roughness: 0.6, metalness: 0.15 }), mzeKapi: Mt({ roughness: 0.55, metalness: 0.12 }), mzeDemir: Mt({ roughness: 0.6, metalness: 0.3 }), mzeOt: Mt({ roughness: 0.95 }) }));

export function mehmetZengi(S) {
  const cep = !!S.cep, r = rasgele(2503), g = S.ham(-7, 6) + 0.1, M = cepheM(O0, AZ, g), Q = M.q, ters = M.ters, Wp = (u, d, h) => M(u, h, d), dikMi = () => globalThis.innerWidth < globalThis.innerHeight * 0.8, kis = (t) => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); };
  const PL = [[L0, 0], [L1, 0], [L1, DN], [U2, DN], [U2, DE], [L0, DE]], ici = (u, d, e = 0) => (u > L0 - e && u < L1 + e && d < e && d > DE - e) || (u > L0 && u < U2 + e && d < DN + e && d > DE - e), avlu = (u, d) => u > DU[0][0] + 0.1 && d < DU[1][1] - 0.1, orta = Q(0, -3);
  const o = {
    C: orta, g: g + GN, W: (x, y, h) => [x, y, g + GN + h], F: 0, T: (x, y) => [x, y], merkez: orta, yari: 8, on: yonV(AZ + 24), tepe: 6, alttan: 1, vakit: "ogle", hedefKay: [0, 0], engeller: [], insanOto: 0, icMalzeme: () => malz(cep), yama: { m: orta, y: 34 }, yayDar: [-4, 7],
    yer: (x, y, h) => { const [u, d] = ters(x, y), q = kis((Math.hypot(u, d + 4) - 20) / 13), a = avlu(u, d) ? 1 - kis((u + 2.6) / 6) * kis((d + 1) / 4) * 0 : 0, z = g + GN * a - 0.03; return z + (h - z) * q; },
    serbest: (x, y) => { const [u, d] = ters(x, y); if (ici(u, d, 0.35)) return false; if (Math.abs(u - DU[0][0]) < 0.5 && d < 3.1) return false; if (Math.abs(d - 2.55) < 0.45 && u > DU[0][0] - 0.3 && u < DU[2][0] + 0.2) return false; return undefined; },
    dolu: [PL.map((p) => Q(...p))], alan: [["toprak", [Q(-2, 0), Q(3, 0), Q(3, 5), Q(-2, 5)]], ["cim", [Q(-22, 2.8), Q(-2, 2.8), Q(-2, 18), Q(-22, 18)]], ["cim", [Q(3, 0), Q(12, 0), Q(12, 18), Q(3, 18)]]],
    agac: [["cinar", ...Q(16, -2), 0.6]], sil: (b) => { const [u, d] = ters(...b.m); return Math.hypot(u - 3, d + 7) < 6; }, yuru: [...Q(-14, 15), ...Q(8, 15)]
  };
  o.bakisSec = () => { const k = dikMi(); o.bakis = { u: yonV(AZ + (k ? 30 : 38)), e: 0.04, d: k ? 23 : 13 }; }; o.bakisSec();
  o.ziyaret = () => [
    { yol: [Wp(-4.5, 11.5, 1.65), Wp(-1.2, 6.6, 1.55)], bak: M(-0.4, 2.7, 0), ad: "Mehmet Zengi Türbesi", yazi: "Kaynağa göre Eretna Beyliği emirlerinden Emirzade Mehmed Bey bu türbeyi 1345’te kendisi yaptırmıştır. Yapı alışılmış kümbetlerden farklıdır: koyu kesme taştandır ve planı L biçimindedir." },
    { yol: [Wp(-1.2, 6.6, 1.55), Wp(-0.12, 3.3, GN + 1.65)], bak: M(-0.12, 2.25, 0), ad: "Geçme taşlı kapı", yazi: "Kapıyı iç içe silmeler çevirir; üstündeki taşlar birbirine geçerek kilitlenir. En üstteki eski kitabe tam okunamadığı için boş bırakıldı. İçinin fotoğrafı bulunamadı; ziyaret burada biter. Bir Fâtiha okunur." },
    { yol: [Wp(-0.12, 3.3, GN + 1.65), Wp(5.5, 5, 1.4), Wp(11.5, 2.2, 1.4)], bak: M(5.6, 2.4, -5), ad: "L biçimli plan", yazi: "Yapının güney kanadı geride kalır ve L’nin kısa kolunu oluşturur. Bu köşe, güney ve doğu yüzleri fotoğraflarda görünmediği için sade çizildi." }
  ];
  o.insan = () => [];
  const T = takim(S, "mze", { r, L: R.tas, dz: R.harc }), { Y, pano, yanlar } = T, X = molozTakim(S, T, { on: "mze" }), { bx } = almasik(S, T, { tas: R.tas, tugla: R.tas, harc: R.harc }), dg = (a, b, c, d) => [[a, c], [b, c], [b, d], [a, d]], sec = X.sec, UV = [0, 0, 1, 0, 1, 1, 0, 1];
  const SIR = [0.42, 0.4, 0.42, 0.41, 0.4, 0.42, 0.41, 0.39], orgu = (N, P, D = [], k = 0, K = R.tas) => X.kesme(N, { P, delik: D, sira: SIR, en: [0.42, 0.98], harc: R.harc, ara: 0.004, k, renk: (s, h) => kar(sec(r() < 0.16 ? R.acik : K), h < GN + 0.5 ? 1.12 : 1) });
  o.yap = () => { const bos = (x, y) => { const [u, d] = ters(x, y); return ici(u, d, 1.2) || (d > -1 && d < 22 && Math.abs(u) < 24); }, agacsiz = (x, y) => { const [u, d] = ters(x, y); return ici(u, d, 1.5) || (d > -1.5 && d < 24 && u > -16 && u < 16); }; aralikAc(S, o, bos); if (S.serpistir) { const e = S.serpistir; S.serpistir = function (b) { const d = e.call(this, b); if (d.ot) d.ot = d.ot.filter(([x, y]) => !bos(x, y)); return d; }; } ayikla(S, o, (x, y) => !agacsiz(x, y)); govde(); kapi(); cevre(); cevre30Yap(); };
  function cevre30Yap() { // 30. tur: fotoğraftaki çevre
    const K30 = { ...o, P: Q, ab: ters, g }, kahve = T_(["#4f453c", "#5c5147", "#43392f"]);
    otsuz30(S, K30, (u, d) => u > -8 && u < -2.6 && d > -13 && d < 2.6);
    cevre30(S, K30, { agac: [["ihlamur", -6.5, -7.5, 1.0], ["ihlamur", -7, -11.5, 1.1], ["gurgen", -5.9, -3.4, 0.75], ["ihlamur", -11, -4.5, 1.15]] });
    { const c = T_(["#8f8b84"])[0], u = L0 - 0.55; cubuk(S, "mzeMet", M(u, GN - 0.2, 0.45), M(u - 0.12, 7.4, 0.62), 0.06, c, 8); }
    for (const [u, d, a, b, h] of [[-1.75, 0.7, 0.55, 0.42, 1.55], [2.35, 0.75, 0.7, 0.5, 1.9], [3.6, 0.9, 0.8, 0.6, 1.4]]) cali30(S, K30, "mzeOt", u, d, GN - 0.05, [a, b, h], T_(["#44632f", "#547a3a", "#36502a"]), r, 2000);
  }
  // Portal kademeleri: [sol, sağ, üst, dip derinliği]
  const KD = [[-1.34, 1.11, 3.56, -0.055], [-1.15, 0.92, 3.36, -0.12], [-0.97, 0.71, 3.16, -0.17], [-0.87, 0.61, 3.03, -0.24]], kd = (i, e = 0) => dg(KD[i][0] - e, KD[i][1] + e, GN - 0.1, KD[i][2] + e);
  function govde() {
    const n = PL.length; for (let i = 0; i < n; i++) { const N = yuzN(M, PL[i], PL[(i + 1) % n]), l = N.l, D = i === 0 ? [kd(0).map(([u, h]) => [u - L0, h])] : []; orgu(N, dg(0, l, GN - 0.1, HT), D); }
    // Taş silme, metal çatı kenarı
    const E = (e) => [[L0 - e, e], [L1 + e, e], [L1 + e, DN + e], [U2 + e, DN + e], [U2 + e, DE - e], [L0 - e, DE - e]], hal = (ad, e0, h0, e1, h1, c) => { const A = E(e0), B = E(e1); for (let i = 0; i < n; i++) { const j = (i + 1) % n, l = Math.hypot(A[j][0] - A[i][0], A[j][1] - A[i][1]); Y(ad).dort(M(A[i][0], h0, A[i][1]), M(A[j][0], h0, A[j][1]), M(B[j][0], h1, B[j][1]), M(B[i][0], h1, B[i][1]), [0, 0, l / 2, 0, l / 2, 0.2, 0, 0.2], c); } };
    hal("Tas", 0, HT - 0.01, 0.07, HT + 0.05, R.sil[1]); hal("Tas", 0.07, HT + 0.05, 0.09, HT + 0.15, R.sil[2]); hal("Tas", 0.09, HT + 0.15, 0.13, HT + 0.16, R.sil[1]); hal("Met", 0.13, HT + 0.16, 0.13, HC - 0.02, kar(R.met[1], 0.8)); hal("Met", 0.13, HC - 0.02, 0.17, HC - 0.02, R.met[0]); hal("Met", 0.17, HC - 0.02, 0.17, HC + 0.02, R.met[0]); hal("Met", 0.17, HC + 0.02, -2.9, HC + 0.42, R.met[1]);
    { const A = E(-2.9), h = HC + 0.42, F = Y("Met"); F.dort(M(A[0][0], h, A[0][1]), M(A[1][0], h, A[1][1]), M(A[4][0] - (U2 - L1), h, A[4][1]), M(A[5][0], h, A[5][1]), UV, R.met[1]); F.dort(M(A[1][0], h, A[2][1]), M(A[3][0], h, A[3][1]), M(A[4][0], h, A[4][1]), M(A[1][0], h, A[4][1]), UV, R.met[1]); }
    for (let i = 0; i < n; i++) { const A = E(0.17), a = A[i], b = A[(i + 1) % n], l = Math.hypot(b[0] - a[0], b[1] - a[1]), m = Math.round(l / 0.95); for (let j = 0; j < m; j++) { const t = j / m, p = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], z = [(b[1] - a[1]) / l, -(b[0] - a[0]) / l]; void z; cubuk(S, "mzeMet", M(p[0], HC - 0.02, p[1]), M(p[0], HC + 0.045, p[1]), 0.022, R.met[0], 5); } }
  }
  function kapi() {
    const N = (s, h, k = 0) => M(s, h, k); KD.forEach((a, i) => { const k0 = i ? KD[i - 1][3] : 0, P = kd(i), c = R.sil[i % 3]; const Z0 = [[a[0], GN - 0.1], [a[0], a[2]], [a[1], a[2]], [a[1], GN - 0.1]]; for (let j = 0; j < 3; j++) { const p = Z0[j], q = Z0[j + 1]; Y("Tas").dort(N(p[0], p[1], k0), N(p[0], p[1], a[3]), N(q[0], q[1], a[3]), N(q[0], q[1], k0), [0, 0, 0.1, 0, 0.1, 2, 0, 2], kar(c, j === 1 ? 0.62 : 0.85)); } if (i < 3) { orgu(N, P, [kd(i + 1)], a[3], R.sil); } });
    // Basık kemerli kapı boşluğu, omuzlarda küçük konsollar
    const kz = KD[3][3], a = -0.585, b = 0.352, m = (a + b) / 2, w = (b - a) / 2, D = [[a, GN + 0.01], [b, GN + 0.01], [b, 1.3], [b + 0.035, 1.34], [b + 0.035, 1.43], ...Array.from({ length: 13 }, (_, i) => { const f = (i / 12) * PI; return [m + (w - 0.02) * Math.sign(Math.cos(f)) * Math.abs(Math.cos(f)) ** 0.8, 1.43 + 0.235 * Math.sin(f) ** 0.85]; }), [a - 0.035, 1.43], [a - 0.035, 1.34], [a, 1.3]];
    orgu(N, dg(KD[3][0], KD[3][1], GN - 0.1, 2.22), [D], kz, R.acik); pano("mzeGecme", N, dg(KD[3][0], KD[3][1], 2.22, KD[3][2]), kz, [1, 1, 1], (s, h) => [(s - KD[3][0]) / 1.48, (h - 2.22) / 0.81]);
    yanlar("mzeTas", N, [...D, D[0]].reverse(), kz, kz - 0.42, R.sil[1]); bx("Tas", N, a - 0.1, b + 0.1, GN - 0.12, GN + 0.03, kz - 0.42, 0.02, kar(R.duv[1], 1));
    // Yeşil demir kanatlar
    const kk = kz - 0.36; pano("mzeKapi", N, D, kk, R.yes); for (const [p, q] of [[a, a + 0.05], [m - 0.045, m - 0.006], [m + 0.006, m + 0.045], [b - 0.05, b]]) bx("Kapi", N, p, q, GN + 0.02, 1.62, kk, kk + 0.018, kar(R.yes, 1.08)); bx("Kapi", N, m - 0.006, m + 0.006, GN + 0.02, 1.65, kk, kk + 0.004, kar(R.yes, 0.3)); cubuk(S, "mzeDemir", N(m + 0.03, 0.62, kk + 0.045), N(m + 0.13, 0.59, kk + 0.045), 0.011, R.dem, 6); cubuk(S, "mzeDemir", N(m + 0.03, 0.62, kk), N(m + 0.03, 0.62, kk + 0.045), 0.013, R.dem, 6); bx("Demir", N, m - 0.02, m + 0.025, 1.03, 1.1, kk + 0.015, kk + 0.04, kar(R.dem, 2.2));
    // Eski kitabe (yazısı boş) ve tanıtım levhası
    bx("Met", N, -0.4, 0.19, 3.67, 4.09, -0.02, 0.012, R.ak); for (const [h0, h1] of [[3.71, 3.87], [3.89, 4.05]]) for (const [p, q, y0, y1] of [[-0.37, 0.15, h0, h0 + 0.006], [-0.37, 0.15, h1 - 0.006, h1], [-0.37, -0.364, h0, h1], [0.144, 0.15, h0, h1]]) bx("Met", N, p, q, y0, y1, 0.01, 0.018, kar(R.ak, 0.78));
    bx("Demir", N, -0.39, 0.167, 1.773, 2.186, kz, kz + 0.02, R.ak); pano("mzeLevha", N, dg(-0.39, 0.167, 1.773, 2.186), kz + 0.022, [1, 1, 1], (s, h) => [(s + 0.39) / 0.557, (h - 1.773) / 0.413]);
  }
  function cevre() {
    // Taş kapaklı alçak bahçe duvarı
    for (let i = 0; i + 1 < DU.length; i++) for (const t of [0, 1]) { const p = DU[i + t], q = DU[i + 1 - t], N = yuzN(M, p, q), m = Math.round(N.l / 1.15); bx("Tas", N, -0.18, N.l + 0.18, GN - 0.3, 0.6, 0, 0.18, R.duv[2]); for (let j = 0; j < m; j++) bx("Tas", N, (N.l * j) / m + (j ? 0.004 : -0.25), (N.l * (j + 1)) / m + (j === m - 1 ? 0.25 : -0.004), 0.6, 0.75, 0, 0.25, kar(R.duv[(j * 2 + i) % 3], 1.1)); }
    for (let i = 0; i < (cep ? 60 : 220); i++) { const t = r(), p = t < 0.5 ? [L0 - 0.25 - r() * 0.7, -r() * 13] : t < 0.75 ? [L0 + r() * 2.6, 0.2 + r() * 0.6] : [1.6 + r() * 2.8, 0.2 + r() * 0.6]; ot(Y("Ot"), M(p[0], GN - 0.02, p[1]), 0.18 + r() * 0.3, r, R.ot, 6); }
  }
  return o;
}
