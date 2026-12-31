// LATİF BABA (BABA SULTAN) TÜRBESİ (Babakale, Ayvacık): denize bakan, düz damlı, ak sıvalı küçük türbe; kapıya siyah taş basamaklarla çıkılır.
// Dayanak: Emirhan Sağdır'ın Commons'taki tek fotoğrafı ve haritadaki iz (4,2 x 5 m). Kamera kapı yüzüne ve deniz ufkuna göre çözüldü.
// Yön: fotoğraf 17.04'te güneşe karşı çekilmiş; kapı doğuya bakar, haritadaki iz de aynı yönde. Tahminler: görünmeyen üç yüz, kubbeciğin tamamı, bahçe.
// Yerel eksen: kapı yüzünün ortası (0, 0); a bakanın sağına, b öne; h yukarı (0 = duvar dibi).
import { kar, PI, aralikAc } from "./cimcime-ortak.js";
import { eksen, sahneO, takimla, bosalt } from "./sahabe-ortak.js";
import { D4 } from "./vezir-ortak.js";
import { ayikla } from "./fatma-hanim-ortak.js";
import { isle } from "./foto.js";
import { doku, tuval, rasgele } from "./dokular.js";
import { Mt, T_ } from "./bursevi-hayrani-doku.js";
import { renk } from "./yapi.js";
import { cubuk } from "./hudayi.js";
import { bcMalzeme, iz, yolBosalt, plakaT, yaprakKume, seritOt, dqYap, siraYap, inceTas } from "./bulut-c-ortak.js";
import { tasT } from "./ahi-emir-ahmed.js";

const AZ = 74.6, W2 = 2.02, BD = 5, HD = 3.62, SA = 0.075;
// Pirinç levha: buruşuk parlaklık, siyah çerçeve, tabelanın kendi yazısı
const levhaT = () => { const W = 1200, H = 592, [c, x] = tuval(W, H), r = rasgele(1311); x.fillStyle = "#a78a2c"; x.fillRect(0, 0, W, H); for (let i = 0; i < 420; i++) { const X = r() * W, Y = r() * H, L = 60 + r() * 260, f = -0.5 + r() * 1.6; x.strokeStyle = ["rgba(236,214,110,", "rgba(92,72,16,", "rgba(255,240,170,", "rgba(132,108,30,"][(r() * 4) | 0] + (0.1 + r() * 0.3) + ")"; x.lineWidth = 6 + r() * 34; x.beginPath(); x.moveTo(X, Y); x.quadraticCurveTo(X + Math.cos(f) * L * 0.5 + r() * 40, Y + Math.sin(f) * L * 0.5 - r() * 40, X + Math.cos(f) * L, Y + Math.sin(f) * L); x.stroke(); } x.strokeStyle = "#060504"; x.lineWidth = 17; x.strokeRect(33, 33, W - 66, H - 66); x.fillStyle = "#060504"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = "900 150px 'DejaVu Serif', Georgia, 'Times New Roman', serif"; x.fillText("LATİF BABA", W / 2 + 8, 208, 985); x.fillText("TÜRBESİ", W / 2 + 8, 408, 740); return c; };
// Sıva: beyaz badana, düşey akıntı ve hafif lekeler
const sivaT = (t) => { const n = 1024, [c, x] = tuval(n, n), r = rasgele(t); x.fillStyle = "#e9e6e0"; x.fillRect(0, 0, n, n); for (let i = 0; i < 260; i++) { const s = 30 + r() * 130, X = r() * n, Y = r() * n, q = x.createRadialGradient(X, Y, 0, X, Y, s), k = r() < 0.5 ? "196,190,180" : "250,249,246"; q.addColorStop(0, `rgba(${k},${0.1 + r() * 0.16})`); q.addColorStop(1, `rgba(${k},0)`); x.fillStyle = q; x.fillRect(X - s, Y - s, 2 * s, 2 * s); } for (let i = 0; i < 9000; i++) { x.fillStyle = r() < 0.5 ? `rgba(120,112,102,${r() * 0.14})` : `rgba(255,255,255,${r() * 0.3})`; x.fillRect(r() * n, r() * n, 1 + r() * 3, 1 + r() * 3); } for (let i = 0; i < 60; i++) { x.fillStyle = `rgba(110,104,96,${0.02 + r() * 0.05})`; x.fillRect(r() * n, r() * n, 1 + r() * 5, 40 + r() * 260); } return c; };
// Aşınmış badana: siyah taşın önünde kalan beyaz boya
const badanaT = () => { const w = 1024, h = 256, [c, x] = tuval(w, h), r = rasgele(1313); for (let i = 0; i < 9000; i++) { const Y = r() * h, X = r() * w, k = 0.92 - 0.55 * Math.abs(Y / h - 0.55) * 1.6; if (r() > k) continue; x.fillStyle = `rgba(${226 + r() * 20},${224 + r() * 18},${220 + r() * 16},${0.5 + r() * 0.5})`; x.beginPath(); x.ellipse(X, Y, 3 + r() * 9, 2 + r() * 7, r() * 3, 0, 7); x.fill(); } x.globalCompositeOperation = "destination-out"; for (let i = 0; i < 1500; i++) { x.fillStyle = `rgba(0,0,0,${0.4 + r() * 0.6})`; x.beginPath(); x.ellipse(r() * w, r() * h, 1 + r() * 5, 1 + r() * 4, r() * 3, 0, 7); x.fill(); } return c; };
// Çakıllı beton
const betonT = (t, K) => { const n = 1024, [c, x] = tuval(n, n), r = rasgele(t); x.fillStyle = K[0]; x.fillRect(0, 0, n, n); for (let i = 0; i < 90; i++) { const s = 60 + r() * 160, X = r() * n, Y = r() * n, q = x.createRadialGradient(X, Y, 0, X, Y, s); q.addColorStop(0, r() < 0.5 ? "rgba(60,56,54,.2)" : "rgba(190,186,178,.18)"); q.addColorStop(1, "rgba(120,120,120,0)"); x.fillStyle = q; x.fillRect(X - s, Y - s, 2 * s, 2 * s); } for (let i = 0; i < 15000; i++) { x.fillStyle = K[1 + ((r() * (K.length - 1)) | 0)]; x.globalAlpha = 0.25 + r() * 0.6; x.beginPath(); x.ellipse(r() * n, r() * n, 1 + r() * 4, 1 + r() * 3, r() * 3, 0, 7); x.fill(); } x.globalAlpha = 1; return c; };
const malzeme = (cep) => bcMalzeme("lbc", cep, 1310, { mermer: {}, ek: (Y) => { const P = (c, uv, g, k, o = {}) => isle(Mt({ map: doku(Y(c), { tam: true }), roughness: 0.95, ...o }), "puruzlu", { uv, guc: g, kabart: k, doy: 0.02, dik: false }), sy = (c, o = {}) => Mt({ map: doku(c, { tekrar: false }), transparent: true, depthWrite: false, roughness: 1, polygonOffset: true, polygonOffsetFactor: -2, ...o }); return {
  lbcBad: P(sivaT(1312), [2.6, 2.6], 0.3, 0.9), lbcBazalt: P(inceTas(1314, 0.6), [0.7, 0.7], 0.8, 2), lbcOyuk: P(tasT(1315, 1), [1, 1], 0.6, 1.3), lbcDuz: P(tasT(1316, 0), [1.2, 1.2], 0.4, 1), lbcHarc: Mt({ roughness: 1 }), lbcYer: P(betonT(1317, ["#8d8780", "#b9b3a9", "#6f6963", "#a49d93", "#57524e"]), [1.6, 1.6], 0.4, 1), lbcBoya: sy(badanaT()), lbcKale: P(plakaT(1318, [[96, 91, 92], [84, 80, 82], [108, 101, 99], [74, 71, 74], [118, 108, 100]], { m: 4.8, sira: 0.3, en: [0.35, 0.8], derz: "#8c857c", oyn: 0.2 }), [4.8, 4.8], 0.5, 1.2), lbcLev: Mt({ map: doku(levhaT(), { tekrar: false }), roughness: 0.85 }), lbcPvc: Mt({ roughness: 0.5 }), lbcCam: Mt({ roughness: 0.12, metalness: 0.1 }), lbcYap: Mt({ roughness: 0.9, side: 2 }), lbcMet: Mt({ roughness: 0.5, metalness: 0.3 }) }; } });
const BZ = T_(["#4d4a4d", "#565256", "#454346", "#5f5a5c"]), OTL = T_(["#a8904f", "#bda566", "#93793f", "#8a7a45", "#c7b276"]), YE = T_(["#5d7a34", "#6f8d3f", "#4b672a", "#86a04e"]), KUR = T_(["#9c7a4c", "#b0905c", "#84643c", "#c2a878"]);

// Babakale Kalesi'nin haritadaki dış izi; surun boyu ve dişleri fotoğrafın sol kenarından
const KD = [-24.4, -39.4, -17.7, -44.8, -10.7, -42.2, 13.2, -105.7, 6.2, -108.2, 6.4, -118.6, 14.7, -122.4, 21, -115.1, 18.6, -108.2, 47.9, -98, 53.4, -102.5, 59.1, -100.3, 60, -94.8, 55.2, -90.9, 48.5, -93.5, 24.7, -31.7, 30.3, -29.9, 31.6, -23.7, 27.2, -19.7, 20.8, -21.7, 20.6, -28.4, -9.1, -38.5, -12.2, -30.8, -21.5, -30.4], KALE = (m) => m[0] > 5 && m[0] < 45 && m[1] < -40 && m[1] > -85;
export function babaSultanAyvacik(S) {
  const X = eksen(S, [2.45, 0.7], AZ, [2.2, 0], 0.2), { P, ab, W: V, g } = X, cep = !!S.cep, lr = (a, b, t) => a + (b - a) * t;
  const o = sahneO(S, X, {
    yari: 4, tepe: 5.3, vakit: "sabah", icMalzeme: () => malzeme(cep), icKat: g, merkez: P(0, -BD / 2), hedefKay: [0, 0.35], bakisAyar: { u: -0.13, e: 0.02, d: 10.5, dik: { s: -0.1, e: 0.03, d: 12.5 } }, yayDar: [-6, 6], yama: { m: P(0, 1), y: 8 },
    yer: (x, y, h) => { const [a, b] = ab(x, y), q = Math.max(Math.abs(a) - 6, -b - BD - 4, b - 11, 0) / 9, t = Math.min(1, q); return lr(g - 0.05, h, t * t * (3 - 2 * t)); },
    serbest: (x, y) => { const [a, b] = ab(x, y); return Math.abs(a) < W2 + 0.35 && b < 1.7 && b > -BD - 0.35 ? false : undefined; }, dolu: [[P(-W2, 0), P(W2, 0), P(W2, -BD), P(-W2, -BD)]],
    sil: (z) => { const m = z.m || [99, 99]; return Math.hypot(...m) < 5 || KALE(m); }, alan: [], agac: [], yuru: [...P(-2, 9), ...P(2, 10)]
  });
  o.alttan = 1; o.insan = () => [];
  o.ziyaret = () => [
    { yol: [V(-1.6, 8.4, 1.6), V(-1.1, 6.6, 1.65)], bak: V(0, 0, 2), ad: "Latif Baba Türbesi", yazi: "Babakale Kalesi'nin yanında, denize bakan küçük bir türbedir. Levhasında Latif Baba Türbesi yazar; kaynakta Baba Sultan adıyla da geçer. Hayatı hakkında güvenilir bilgi bulunamadı." },
    { yol: [V(-0.9, 5, 1.6), V(-0.5, 3.6, 1.65)], bak: V(0, 0, 1.7), ad: "Kapı ve basamaklar", yazi: "Kapıya siyah taş basamaklarla çıkılır; önlerinde eski badana kalmıştır. Kapının üstü sivri bir girinti hâlindedir. İçerisi fotoğrafta görünmediği için çizilmedi. Bir Fâtiha okunur." },
    { yol: [V(-3.9, 7.2, 1.6), V(-3.6, 5.6, 1.65)], bak: V(-1.8, -1, 2.3), ad: "Düz dam", yazi: "Ak sıvalı gövdenin üstünde kenarı yuvarlatılmış düz bir dam, ortasında küçük bir kubbe vardır. Elimizde yalnız kapı yüzünün fotoğrafı var; öteki yüzler sade, kubbe yaklaşık çizildi." }
  ];
  takimla(S, "lbc", o, BZ, renk("#3b393b"), 1310); const { r, T_: T } = o, { pano, kutu } = T, dq = dqYap(S), ton = (c, k = 0.05) => kar(c, 1 - k + r() * 2 * k), AK = renk("#d9d5cd"), PV = renk("#f0f1f3");
  const MO = (a, h, d) => V(a, d, h), YUZ = [[MO, -W2, W2], [(u, h, d) => V(W2 + d, u, h), -BD, 0], [(u, h, d) => V(u, -BD - d, h), -W2, W2], [(u, h, d) => V(-W2 - d, u, h), -BD, 0]];
  const kap = [[-0.7, 0.98], [0.75, 0.98], [0.74, 2.54], [0.02, 2.87], [-0.7, 2.54]];
  function govde() {
    YUZ.forEach(([M, u0, u1], i) => {
      pano("lbcBad", M, D4(u0, u1, -0.25, HD), 0, AK, (u, h) => [u + i * 1.7, h], i ? undefined : [kap]);
      iz(T, "lbcNem", M, D4(u0, u1, -0.2, 0.9), -0.2, 0.9, 0.005, { en: 6, kay: i, c: [0.9, 0.86, 0.8] });
    });
    // damın yuvarlak kenarı: kesit boyunca küçük oynamalar
    const PF = [[0, HD - 0.02], [SA - 0.02, HD + 0.02], [SA, HD + 0.06], [SA, HD + 0.13], [SA - 0.03, HD + 0.175], [-0.14, HD + 0.21]], N = cep ? 10 : 34, KR = [[-W2, 0], [W2, 0], [W2, -BD], [-W2, -BD]];
    for (let k = 0; k < 4; k++) { const p = KR[k], q = KR[(k + 1) % 4], L = Math.hypot(q[0] - p[0], q[1] - p[1]), t = [(q[0] - p[0]) / L, (q[1] - p[1]) / L], n = [-t[1], t[0]], J = Array.from({ length: N + 1 }, (_, i) => (i % N ? [(r() - 0.5) * 0.022, (r() - 0.5) * 0.024] : [0, 0])), at = (i, [d, h]) => { const s = -d + ((L + 2 * d) * i) / N, e = d + J[i][0] * (d > 0.02 ? 1 : 0); return V(p[0] + t[0] * s + n[0] * e, p[1] + t[1] * s + n[1] * e, h + J[i][1]); }; for (let i = 0; i < N; i++) for (let j = 1; j < PF.length; j++) dq("lbcBad", [at(i, PF[j - 1]), at(i + 1, PF[j - 1]), at(i + 1, PF[j]), at(i, PF[j])], kar(AK, j > 3 ? 0.86 : j === 1 ? 0.82 : 0.95), V(p[0] + t[0] * L / 2 + n[0] * 9, p[1] + t[1] * L / 2 + n[1] * 9, HD + (j > 3 ? 9 : 0)), [[(L * i) / N, j * 0.08], [(L * (i + 1)) / N, j * 0.08], [(L * (i + 1)) / N, j * 0.08 + 0.08], [(L * i) / N, j * 0.08 + 0.08]]); }
    dq("lbcBad", [V(-W2 + 0.12, -0.12, HD + 0.2), V(W2 - 0.12, -0.12, HD + 0.2), V(W2 - 0.12, -BD + 0.12, HD + 0.2), V(-W2 + 0.12, -BD + 0.12, HD + 0.2)], kar(AK, 0.86), V(0, -2, 20), [[0, 0], [4, 0], [4, 5], [0, 5]]);
    // damın önünde koyu çatlaklar
    for (const [a, b] of [[-1.6, -1.35], [-1.15, -0.95], [0.12, 0.35], [-0.35, -0.1]]) kutu("lbcBazalt", MO, (a + b) / 2, HD + 0.158, b - a, 0.014, SA - 0.03, SA - 0.012, BZ[3]);
    // kubbecik ve ucu
    const zk = g + HD + 0.18, c = P(-0.28, -BD / 2); S.torna("lbcBad", c, [[1.5, zk], [1.46, zk + 0.2], [1.33, zk + 0.5], [1.08, zk + 0.82], [0.72, zk + 1.1], [0.36, zk + 1.27], [0.08, zk + 1.36], [0.06, zk + 1.38], [0.065, zk + 1.5], [0.045, zk + 1.55], [0.001, zk + 1.57]], cep ? 18 : 40, kar(AK, 0.88));
  }
  function kapi() {
    // girintinin yanakları, eşik, plastik doğrama
    const Dd = -0.09, n = kap.length; for (let i = 0; i < n; i++) { const p = kap[i], q = kap[(i + 1) % n], w = Math.hypot(q[0] - p[0], q[1] - p[1]); dq("lbcBad", [MO(...p, 0), MO(...q, 0), MO(...q, Dd), MO(...p, Dd)], kar(AK, i === 0 ? 1 : 0.84), MO(0.02, 1.9, 0), [[0, 0], [w, 0], [w, 0.09], [0, 0.09]]); }
    pano("lbcPvc", MO, kap, Dd, kar(PV, 0.93)); const cit = (a, b, h0, h1, d0 = Dd, d1 = Dd + 0.05, c = PV) => kutu("lbcPvc", MO, (a + b) / 2, h0, b - a, h1 - h0, d0, d1, c), yiv = kar(PV, 0.5);
    cit(-0.67, -0.61, 1.04, 2.51); cit(0.66, 0.72, 1.04, 2.51); cit(-0.67, 0.72, 1.04, 1.1); cit(-0.67, 0.72, 2.31, 2.41); cit(0.2, 0.26, 1.1, 2.31, Dd, Dd + 0.045);
    // alınlık: iki eğik pervaz, düşey lambri
    for (const [p, q] of [[[-0.67, 2.47], [0.02, 2.8]], [[0.02, 2.8], [0.72, 2.47]]]) { const M = (s, e, d) => MO(lr(p[0], q[0], s), lr(p[1], q[1], s) - e, d); dq("lbcPvc", [M(0, 0.06, Dd + 0.05), M(1, 0.06, Dd + 0.05), M(1, 0, Dd + 0.05), M(0, 0, Dd + 0.05)], PV, MO(0, 2.6, 9)); dq("lbcPvc", [M(0, 0.06, Dd), M(1, 0.06, Dd), M(1, 0.06, Dd + 0.05), M(0, 0.06, Dd + 0.05)], kar(PV, 0.7), MO(0, 1, 0)); }
    for (let i = 1; i < 14; i++) { const a = lr(-0.61, 0.66, i / 14), h = 2.8 - Math.abs(a - 0.02) * 0.47 - 0.07; if (h > 2.43) kutu("lbcPvc", MO, a, 2.41, 0.006, h - 2.41, Dd, Dd + 0.004, yiv); }
    // kanatlar
    const kanat = (a, b, ca, cb, m) => { cit(a, b, 1.11, 1.18, Dd, Dd + 0.03); cit(a, b, 2.22, 2.3, Dd, Dd + 0.03); cit(a, ca, 1.18, 2.22, Dd, Dd + 0.03); cit(cb, b, 1.18, 2.22, Dd, Dd + 0.03); cit(ca, cb, 1.57, 1.65, Dd, Dd + 0.03); for (let i = 1; i < m; i++) kutu("lbcPvc", MO, lr(ca, cb, i / m), 1.18, 0.006, 0.39, Dd, Dd + 0.004, yiv);
      pano("lbcCam", MO, D4(ca, cb, 1.65, 2.22), Dd + 0.006, renk("#2a2622")); const Q = (L, c) => pano("lbcCam", MO, L.map(([s, t]) => [lr(ca, cb, s), lr(1.65, 2.22, t)]), Dd + 0.008, c); if (m > 3) { Q([[0, 0.5], [0.3, 0.85], [0.62, 1], [0, 1]], renk("#5b4a38")); Q([[0, 0], [0.55, 0], [0.5, 0.45], [0.2, 0.62], [0, 0.5]], renk("#41332a")); Q([[0, 0.86], [0.09, 1], [0, 1]], renk("#e4e8ee")); } for (const [p, q, h0, h1] of [[ca, cb, 1.65, 1.662], [ca, cb, 2.208, 2.22], [ca, ca + 0.012, 1.65, 2.22], [cb - 0.012, cb, 1.65, 2.22]]) kutu("lbcPvc", MO, (p + q) / 2, h0, q - p, h1 - h0, Dd, Dd + 0.036, kar(PV, 0.8)); }; kanat(-0.6, 0.2, -0.51, 0.04, 6); kanat(0.26, 0.66, 0.34, 0.53, 3);
    kutu("lbcMet", MO, 0.125, 1.5, 0.045, 0.31, Dd + 0.03, Dd + 0.045, renk("#8f9196")); cubuk(S, "lbcMet", MO(0.125, 1.725, Dd + 0.09), MO(0, 1.73, Dd + 0.09), 0.011, renk("#4d4f55"), 8); cubuk(S, "lbcMet", MO(0.125, 1.725, Dd + 0.04), MO(0.125, 1.725, Dd + 0.09), 0.012, renk("#4d4f55"), 8); S.torna("lbcMet", P(0.125, Dd + 0.05), [[0.001, g + 1.58], [0.014, g + 1.585], [0.014, g + 1.61], [0.001, g + 1.615]], 8, renk("#55575c")); for (const h of [2.352, 1.066]) kutu("lbcMet", MO, 0.04, h, 0.075, 0.012, Dd + 0.05, Dd + 0.053, renk("#33353a"));
    // levha
    dq("lbcLev", [MO(-1.89, 1.985, 0.012), MO(-0.795, 1.985, 0.012), MO(-0.795, 2.515, 0.012), MO(-1.89, 2.515, 0.012)], [0.72, 0.68, 0.6], MO(0, 2, 9), [[0, 0], [1, 0], [1, 1], [0, 1]]);
    // fincanlar ve kablo
    for (const a of [-0.57, -0.25]) { cubuk(S, "lbcMet", MO(a, 3.36, 0), MO(a, 3.41, 0.07), 0.012, renk("#4a4642"), 6); S.torna("lbcMet", P(a, 0.07), [[0.001, g + 3.37], [0.03, g + 3.375], [0.034, g + 3.4], [0.02, g + 3.42], [0.032, g + 3.44], [0.026, g + 3.475], [0.001, g + 3.48]], 10, renk("#5a5450")); }
    const tel = (L, R = 0.0045, c = renk("#6f6a64")) => { for (let i = 1; i < L.length; i++) cubuk(S, "lbcMet", MO(L[i - 1][0], L[i - 1][1], 0.018), MO(L[i][0], L[i][1], 0.018), R, c, 5); };
    tel([[-0.57, 3.4], [-0.66, 3.39], [-0.75, 3.34], [-0.78, 3.24], [-0.75, 3.1], [-0.66, 2.97], [-0.52, 2.83]], 0.004); tel([[-0.25, 3.38], [-0.27, 3.28], [-0.34, 3.15], [-0.45, 3], [-0.52, 2.85]], 0.004); tel([[-0.57, 3.36], [-0.5, 3.23], [-0.42, 3.26], [-0.33, 3.24], [-0.25, 3.33]], 0.005); tel([[-0.52, 3.22], [-0.61, 2.88], [-0.7, 2.55], [-0.83, 2.2], [-1, 1.85], [-1.22, 1.45], [-1.45, 1], [-1.66, 0.6], [-1.85, 0.3], [-2, 0.12], [-2.12, 0.04]]);
    for (const [a, h, s] of [[-1.92, 0.4, 0.05], [-1.94, 0.5, 0.035], [-1.93, 0.66, 0.028]]) pano("lbcBazalt", MO, Array.from({ length: 11 }, (_, i) => { const f = (i / 11) * 2 * PI, q = s * (0.7 + 0.6 * r()); return [a + q * 0.7 * Math.cos(f), h + q * 1.6 * Math.sin(f)]; }), 0.006, renk("#8d9298"));
  }
  // Basamaklar: üstte badanalı sahanlık, altında önü badana artığı siyah taşlar
  function basamak() {
    const tas = (a0, a1, b0, b1, h0, h1, c, ad, y = 0) => { const E = 0.02, n = cep ? 3 : 9, j = (s) => (r() - 0.5) * s, F = [], G = []; for (let i = 0; i <= n; i++) { const t = i / n; F.push([lr(a0, a1, t), b1 + y * (0.5 - t) + j(0.02), h1 + j(0.012)]); G.push([lr(a0, a1, t), b1 + y * (0.5 - t) - 0.03 + j(0.02)]); } for (let i = 0; i < n; i++) { const p = F[i], q = F[i + 1], uv = (a, b) => [a, b]; dq(ad, [V(p[0], b0, h1), V(q[0], b0, h1), V(q[0], q[1] - E, q[2]), V(p[0], p[1] - E, p[2])], c, V(0, 1, 20), [uv(p[0], b0), uv(q[0], b0), uv(q[0], q[1]), uv(p[0], p[1])]); dq(ad, [V(p[0], p[1] - E, p[2]), V(q[0], q[1] - E, q[2]), V(q[0], q[1], q[2] - 0.03), V(p[0], p[1], p[2] - 0.03)], c, V(0, 9, 9), [[p[0], 0], [q[0], 0], [q[0], 0.04], [p[0], 0.04]]); dq(ad, [V(G[i][0], G[i][1], h0), V(G[i + 1][0], G[i + 1][1], h0), V(q[0], q[1], q[2] - 0.03), V(p[0], p[1], p[2] - 0.03)], kar(c, 0.9), V(0, 9, h0), [[p[0], 0], [q[0], 0], [q[0], h1 - h0], [p[0], h1 - h0]]); if (ad === "lbcBazalt" && h1 > 0.2) dq("lbcBoya", [V(G[i][0], G[i][1] + 0.006, h0), V(G[i + 1][0], G[i + 1][1] + 0.006, h0), V(q[0], q[1] + 0.005, h1 - 0.045), V(p[0], p[1] + 0.005, h1 - 0.045)], [1, 1, 1], V(0, 9, h0), [[i / n, 0], [(i + 1) / n, 0], [(i + 1) / n, 1], [i / n, 1]]); } for (const [a, s] of [[a0, -1], [a1, 1]]) dq(ad, [V(a, b0, h0), V(a, b1 + y * (s < 0 ? 0.5 : -0.5) - 0.03, h0), V(a, b1 + y * (s < 0 ? 0.5 : -0.5) - 0.01, h1), V(a, b0, h1)], kar(c, 0.85), V(s * 9, 0.5, 0.5), [[b0, h0], [b1, h0], [b1, h1], [b0, h1]]); };
    tas(-0.66, 0.79, 0, 0.5, 0.78, 0.9, AK, "lbcBad"); tas(-0.62, 0.7, 0, 0.47, 0, 0.8, kar(AK, 0.94), "lbcBad"); tas(-0.55, 0.71, 0.4, 0.85, 0.02, 0.61, BZ[0], "lbcBazalt", 0.06); tas(-0.5, 0.76, 0.75, 1.1, 0.02, 0.335, BZ[1], "lbcBazalt", 0.16); tas(-0.46, 0.91, 0.9, 1.5, -0.1, 0.045, BZ[2], "lbcBazalt", 0.18);
    // sol yanda basamakların badanalı yanağı
    dq("lbcBad", [V(-0.67, 0, 0), V(-0.56, 0.78, 0), V(-0.56, 0.78, 0.5), V(-0.66, 0, 0.82)], kar(AK, 0.88), V(-9, 0.5, 0.5), [[0, 0], [0.8, 0], [0.8, 0.5], [0, 0.82]]);
    // sahanlıkta aşınmış desen artığı: yalnız leke
    for (let i = 0; i < 150; i++) { const a = -0.6 + r() ** 1.5 * 1.3, b = 0.06 + r() * 0.36, s = 0.005 + r() * 0.016; pano("lbcBazalt", (u, v, d) => V(u, v, 0.902 + d), Array.from({ length: 7 }, (_, k) => { const f = (k / 7) * 2 * PI, q = s * (0.5 + r()); return [a + q * 1.4 * Math.cos(f), b + q * Math.sin(f)]; }), 0.001 + i * 0.00002, kar(renk("#8d9088"), 0.85 + r() * 0.3)); }
  }
  function bahce() {
    // beton çevre: kapı önünde geniş, iki yanda dar
    const ZM = [[-3.1, -BD - 1.2], [3, -BD - 1.2], [3, -0.4], [3.4, 1.4], [3.9, 3.4], [4.4, 7], [4.2, 12], [-4.4, 12], [-4.6, 7], [-4.4, 3.6], [-3.9, 1.6], [-3.1, 0.2]], ic = (x, y) => { let t = false; for (let i = 0, j = ZM.length - 1; i < ZM.length; j = i++) if (ZM[i][1] > y !== ZM[j][1] > y && x < ((ZM[j][0] - ZM[i][0]) * (y - ZM[i][1])) / (ZM[j][1] - ZM[i][1]) + ZM[i][0]) t = !t; return t; };
    pano("lbcYer", (u, v, d) => V(u, v, d), ZM, 0, [1, 1, 1], (u, v) => [u, v]);
    // duvar dibinden inen ak sıva bandı
    for (const [a0, a1, b0, b1] of [[-2.05, -0.56, 0, 0.42], [0.72, 2.05, 0, 0.62]]) dq("lbcBad", [V(a0, b0, 0.03), V(a1, b0, 0.03), V(a1, b1, 0.004), V(a0, b1, 0.004)], kar(AK, 0.72), V(0, 1, 9), [[a0, b0], [a1, b0], [a1, b1], [a0, b1]]);
    // sağda alçak bordür
    { const M = (u, h, d) => V(2.62 + d + u * 0.05, 0.4 - u, h); for (let i = 0; i < 7; i++) kutu("lbcYer", M, i * 0.9 + 0.45, -0.05, 0.89, 0.2, -0.08, 0.08, [1.1, 1.08, 1.02]); }
    // kuru ot ve çalılar
    const N = cep ? 160 : 620; for (let i = 0; i < N; i++) { const sol = r() < 0.55, a = sol ? -3.1 - r() * 6 : 3 + r() * 6, b = -BD - 1 + r() * (sol ? 12 : 11); if (ic(a, b) || ic(a * 0.95, b)) continue; seritOt(S, "lbcYap", V, [a, b, -0.05], 0.45 + r() * 0.6, 9, OTL, r, { w: 0.008, yat: 0.45, m: 4 }); }
    const cali = (a, b, R, H, n, K) => { for (let i = 0; i < 9; i++) { const f = i * 2.4, q = i ? R * 0.62 : 0; yaprakKume(S, "lbcYap", V, [a + q * Math.cos(f), b + q * Math.sin(f), H * (0.3 + 0.55 * ((i * 0.37) % 1))], R * 0.45, H * 0.27, n / 8, K, 0.075, r, { sark: 0.4, en: 0.4 }); } };
    for (const [a, b, R, H] of [[-3.7, -0.6, 0.7, 1.35], [-4.6, -1.4, 0.9, 1.5], [-5.6, 0.2, 1, 1.45], [-4.9, 1.6, 0.75, 1.1], [-6.4, 2.4, 0.95, 1.3], [-4.1, -3, 0.8, 1.5], [-6.8, -1.8, 1, 1.6]]) { cali(a, b, R, H, 1500, YE); cali(a + 0.3, b + 0.4, R * 0.8, H * 0.7, 500, KUR); }
    for (const [a, b, R, H] of [[4, -1.2, 0.75, 1.9], [4.7, -0.2, 0.8, 1.6], [5.6, -2, 1, 1.7], [5.2, 1.6, 0.7, 1.1], [4.2, -3.4, 0.8, 1.6]]) { cali(a, b, R, H, 1700, YE); for (let i = 0; i < 6; i++) cubuk(S, "lbcAhsap", V(a + r() * 0.2, b + r() * 0.2, -0.05), V(a + (r() - 0.5) * R, b + (r() - 0.5) * R, H * 0.7), 0.008, renk("#8a7d68"), 5); }
  }
  function kale() {
    const L = []; for (let i = 0; i < KD.length; i += 2) L.push([KD[i] + 5.5, KD[i + 1] + 6.2]); const n = L.length, zu = g + 5.9, zd = g + 7.4, C = [1, 1, 1], KN = 2.2;
    for (let i = 0; i < n; i++) { const p = L[i], q = L[(i + 1) % n], w = Math.hypot(q[0] - p[0], q[1] - p[1]), t = [(q[0] - p[0]) / w, (q[1] - p[1]) / w]; let N = [t[1], -t[0]]; const ort = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], icP = (x, y) => { let s = false; for (let a = 0, b = n - 1; a < n; b = a++) if (L[a][1] > y !== L[b][1] > y && x < ((L[b][0] - L[a][0]) * (y - L[a][1])) / (L[b][1] - L[a][1]) + L[a][0]) s = !s; return s; }; if (icP(ort[0] + N[0] * 0.3, ort[1] + N[1] * 0.3)) N = [-N[0], -N[1]]; const M = (u, h, d) => [p[0] + t[0] * u + N[0] * d, p[1] + t[1] * u + N[1] * d, h], bk = M(w / 2, zu, 40), yz = (u0, u1, h0, h1, d, b = bk) => dq("lbcKale", [M(u0, h0, d), M(u1, h0, d), M(u1, h1, d), M(u0, h1, d)], C, b, [[u0, h0], [u1, h0], [u1, h1], [u0, h1]]);
      yz(0, w, g - 9, zu, 0); yz(0, w, g - 9, zu, -KN, M(w / 2, zu, -40)); dq("lbcKale", [M(0, zu, 0), M(w, zu, 0), M(w, zu, -KN), M(0, zu, -KN)], C, M(w / 2, 99, 0), [[0, 0], [w, 0], [w, KN], [0, KN]]);
      const m = Math.max(1, Math.round(w / 5.6)), e = w / m; for (let j = 0; j < m; j++) { const a = j * e + (j ? 0.5 : 0), b = (j + 1) * e - (j < m - 1 ? 0.5 : 0); yz(a, b, zu, zd, 0.001); yz(a, b, zu, zd, -0.9, M(w / 2, zu, -40)); dq("lbcKale", [M(a, zd, 0), M(b, zd, 0), M(b, zd - 0.25, -0.9), M(a, zd - 0.25, -0.9)], C, M(w / 2, 99, 0), [[a, 0], [b, 0], [b, 0.9], [a, 0.9]]); for (const [u, y] of [[a, -9], [b, 9]]) dq("lbcKale", [M(u, zu, 0), M(u, zu, -0.9), M(u, zd - 0.25, -0.9), M(u, zd, 0)], C, M(u + y, zu, -0.4), [[0, 0], [0.9, 0], [0.9, 1.4], [0, 1.5]]); } }
  }
  o.yap = () => { const bos = (x, y) => { const [a, b] = ab(x, y); return Math.abs(a) < 6.5 && b > -BD - 2.5 && b < 12; }; aralikAc(S, o, bos); bosalt(S, o, [[-6.5, 6.5, -BD - 2.5, 12]]); ayikla(S, o, (x, y) => !bos(x, y)); yolBosalt(S, bos, { ot: 1 }); govde(); kapi(); basamak(); bahce(); kale(); };
  return o;
}
