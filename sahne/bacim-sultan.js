// BACIM SULTAN TÜRBESİ (Nallıhan, Tekke köyü): moloz taş duvarlı uzun yapı, kiremit çatıdan yükselen üç çok köşeli kasnak ve ak külah.
// Dayanak: Sadık Yurtman'ın Commons'taki tek fotoğrafı (CC BY-SA 3.0) ve haritadaki iz. Kamera uzun batı yüzüne göre çözüldü.
// Fotoğrafın sol altını kapatan parmak gölgesi yok sayıldı. Tahminler: öteki üç yüz, kapının yeri, minarenin ait olduğu cami.
// Yerel eksen: batı yüzünün ortası (0, 0); a sağa (güney), b batıya; gövde a -11,75..11,75, b -7,2..0; h yukarı (0 = bahçe).
import { cubuk } from "./hudayi.js";
import { kar, PI, aralikAc } from "./cimcime-ortak.js";
import { eksen, sahneO, takimla, bosalt, kirmaCati } from "./sahabe-ortak.js";
import { D4 } from "./vezir-ortak.js";
import { ayikla } from "./fatma-hanim-ortak.js";
import { isle } from "./foto.js";
import { doku, tuval, rasgele } from "./dokular.js";
import { Mt, T_ } from "./bursevi-hayrani-doku.js";
import { renk } from "./yapi.js";
import { bcMalzeme, inceTas, iz, molozT, plakaT, yolBosalt, yaprakKume, seritOt, dqYap } from "./bulut-c-ortak.js";

const AZ = 284, L2 = 11.75, D = 7.2, E = 3.99, BN = 3.14, SK = 4.12, MB = -3.6, YK = 1.92, SA = 0.42;
// Ak sıva: hafif leke, kabarma ve akıntı izi
const sivaT = () => { const n = 1024, [c, x] = tuval(n), r = rasgele(1371); x.fillStyle = "#ecebe6"; x.fillRect(0, 0, n, n); for (let i = 0; i < 120; i++) { const s = 30 + r() * 120, X = r() * n, Y = r() * n, q = x.createRadialGradient(X, Y, 0, X, Y, s), k = r() < 0.55 ? "188,186,180" : "255,255,252"; q.addColorStop(0, `rgba(${k},${0.12 + r() * 0.22})`); q.addColorStop(1, `rgba(${k},0)`); x.fillStyle = q; x.fillRect(X - s, Y - s, 2 * s, 2 * s); } for (let i = 0; i < 34; i++) { let X = r() * n, Y = r() * n; x.strokeStyle = `rgba(150,146,138,${0.15 + r() * 0.3})`; x.lineWidth = 0.8 + r() * 1.6; x.beginPath(); x.moveTo(X, Y); for (let j = 0; j < 8; j++) { X += (r() - 0.5) * 34; Y += 8 + r() * 20; x.lineTo(X, Y); } x.stroke(); } for (let i = 0; i < 7000; i++) { x.fillStyle = r() < 0.5 ? `rgba(130,128,122,${r() * 0.14})` : `rgba(255,255,255,${r() * 0.3})`; x.fillRect(r() * n, r() * n, 1 + r() * 3, 1 + r() * 3); } return c; };
const kesmeT = () => { const n = 1024, [c, x] = tuval(n), r = rasgele(1372), s = 14, h = n / s; x.fillStyle = "#6f6f70"; x.fillRect(0, 0, n, n); for (let j = 0; j < s; j++) { const m = 7, w = n / m, k = j % 2 ? w / 2 : 0; for (let i = -1; i < m; i++) { const v = 214 + r() * 26; x.fillStyle = `rgb(${v | 0},${(v - 1) | 0},${(v - 5) | 0})`; x.fillRect(i * w + k + 3, j * h + 3, w - 6, h - 6); } } return c; };
const malzeme = (cep) => bcMalzeme("bm", cep, 1370, { mermer: {}, ek: (Y) => { const P = (c, uv, g, k, o = {}) => isle(Mt({ map: doku(Y(c), { tam: true }), roughness: 0.95, ...o }), "puruzlu", { uv, guc: g, kabart: k, doy: 0.02, dik: false }); return {
  bmMol: P(molozT(1373, 5.2, 3.12, 2560, 1536, 0.25, 0.15, ["#96714e", "#85684c", "#a27c50", "#7d6854", "#8c6246", "#73665c", "#8d5338", "#66292a", "#ab8c5e", "#85776a", "#5c2628", "#94704e", "#7a6a5c", "#702f2a"], { harc: "#8c8780", pay: 0.045, tugla: 0 }), [5.2, 3.12], 0.7, 1.8), bmSiva: Mt({ map: doku(Y(sivaT()), { tam: true }), roughness: 0.95 }), bmKesme: Mt({ map: doku(Y(kesmeT()), { tam: true }), roughness: 0.95 }), bmTas: P(inceTas(1374, 0.4), [1, 1], 0.5, 1.4), bmYer: P(plakaT(1375, [[176, 170, 160], [164, 158, 148], [186, 180, 170]], { m: 3.2, sira: 0.4, en: [0.4, 0.8], derz: "#868078", oyn: 0.06 }), [3.2, 3.2], 0.4, 0.8), bmKiremit: Mt({ roughness: 0.9 }), bmBoya: Mt({ roughness: 0.6 }), bmMet: Mt({ roughness: 0.55, metalness: 0.35 }), bmYap: Mt({ roughness: 0.9, side: 2 }) }; } });
const KI = T_(["#7a3230", "#6c2a2a", "#863a35", "#5f2526", "#7e342f", "#6a2e2e"]), AK = renk("#f6f3ec"), AH = renk("#5e2a20"), YE = T_(["#4d6a34", "#5d7a3c", "#3e5529"]), LA = T_(["#3c5a38", "#4a6a44", "#33502f"]);
// üç kasnak: yer, yarıçap, saçak ve tepe yüksekliği
const KS = [[-7.79, 1.88, 6.35, 8.58], [0, 2.95, 7.98, 11.21], [7.79, 1.88, 6.35, 8.58]];

export function bacimSultan(S) {
  const X = eksen(S, [-6.8, -15.5], AZ, [L2, 6], 0.25), { P, ab, W: V, g } = X, cep = !!S.cep, lr = (a, b, t) => a + (b - a) * t, yum = (t) => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); };
  const o = sahneO(S, X, {
    yari: 12, tepe: 11.2, vakit: "ogle", icMalzeme: () => malzeme(cep), icKat: g, merkez: P(0, MB), hedefKay: [0, 0], bakisAyar: { u: 0.1, e: 0.02, d: 27, dik: { s: 0.3, e: 0.05, d: 42 } }, yayDar: [-6, 6], yama: { m: P(0, 5), y: 20 },
    yer: (x, y, h) => { const [a, b] = ab(x, y), q = Math.max(Math.abs(a) - 13, b - 9, -b - 8.5, 0) / 13; return lr(g - 0.03, h, yum(q)); },
    serbest: (x, y) => { const [a, b] = ab(x, y); if (Math.abs(a) < L2 + 0.3 && b < 0.3 && b > -D - 0.3) return false; if (Math.hypot(a + 1.5, b - 1.6) < 1 || (a > 10.2 && a < 12.3 && b > 0.5 && b < 1.9)) return false; return undefined; },
    dolu: [], sil: (z) => Math.hypot(...((q) => [Math.max(0, Math.abs(q[0]) - 9), q[1] + 3.6])(ab(...(z.m || [99, 99])))) < 4, alan: [], agac: [], yuru: [...P(-5, 12), ...P(9, 11)]
  });
  o.insan = () => [];
  const ye = (p, h = 1.65) => [p[0], p[1], S.h(p[0], p[1]) + h]; // göz yerden
  o.ziyaret = () => [
    { yol: [ye(V(5, 24, 0)), ye(V(4, 21, 0))], bak: V(-0.4, -3, 4.6), ad: "Bacım Sultan Türbesi", yazi: "Uzun moloz taş yapının kiremit çatısından üç çok köşeli kasnak yükselir; hepsi ak sıvalı, sivri külahlıdır. Kaynağa göre Bacım Sultan, Tapduk Emre'nin kızıdır. Fotoğraf yalnız bu uzun yüzü gösterir; öteki yüzler yaklaşık çizildi." },
    { yol: [V(2.6, 9.5, 1.7), V(1.6, 8, 1.7)], bak: V(0.2, -2, 5.6), ad: "Üç külah", yazi: "Ortadaki kasnak geniş ve yüksek, iki yandakiler küçük ve basıktır. Kaynağa göre tek çatı altındaki üç odada on kabir bulunur; bu üç külah da o üç odayı düşündürür." },
    { yol: [V(6.4, 5.4, 1.6), V(5.6, 3.6, 1.6)], bak: V(3.2, 0, 1.7), ad: "Moloz duvar", yazi: "Duvar kahverengi, sarı ve koyu kırmızı taşlarla örülmüş, üstüne ak sıvalı bir kuşak çekilmiştir. Bu yüzde kapı görünmez. İçerisinin fotoğrafı olmadığı için iç mekân çizilmedi. Bir Fâtiha okunur." }
  ];
  takimla(S, "bm", o, KI, renk("#8f867c"), 1370); const { r, T_: T } = o, { pano, kutu } = T, dq = dqYap(S), ton = (c, k = 0.06) => kar(c, 1 - k + r() * 2 * k);
  const YZ = [[(u, h, d) => V(u - L2, d, h), 2 * L2], [(u, h, d) => V(L2 + d, -u, h), D], [(u, h, d) => V(L2 - u, -D - d, h), 2 * L2], [(u, h, d) => V(-L2 - d, u - D, h), D]];
  // çatının verilen noktadaki yüksekliği (kırma çatı)
  const A0 = L2 + SA, B0 = SA, B1 = -D - SA, MA = 9.8, cH = (a, b) => { const q = Math.min((B0 - b) / (B0 - MB), (b - B1) / (MB - B1), (A0 - Math.abs(a)) / (A0 - MA)); return SK + YK * Math.max(0, Math.min(1, q)); };
  function govde() {
    YZ.forEach(([M, l], k) => {
      pano("bmMol", M, D4(0, l, -0.5, BN), 0, [1.42, 1.2, 1.06], (u, h) => [(u + k * 1.7) / 5.2, h / 3.12]);
      // sıva kuşağının alt kenarı taşlara göre hafif dalgalı
      const n = cep ? 20 : 90, al = (i) => BN - 0.02 + 0.05 * Math.sin(i * 1.7 + k) * Math.sin(i * 0.63); for (let i = 0; i < n; i++) { const a = (i / n) * l, b = ((i + 1) / n) * l; dq("bmSiva", [M(a, al(i), 0.03), M(b, al(i + 1), 0.03), M(b, E, 0.03), M(a, E, 0.03)], renk("#fbf3e2"), M(l / 2, 3, 40), [[a / 3, al(i) / 3], [b / 3, al(i + 1) / 3], [b / 3, E / 3], [a / 3, E / 3]]); dq("bmSiva", [M(a, al(i), 0.03), M(b, al(i + 1), 0.03), M(b, al(i + 1), -0.02), M(a, al(i), -0.02)], renk("#a59f94"), M(a, -9, 0)); }
      for (let u = 1.2; u < l - 0.5; u += 2.95) kutu("bmMet", M, u, 3.62, 0.055, 0.055, 0.02, 0.05, renk("#3a3634")); // kuşaktaki küçük boru ağızları
      iz(T, "bmNem", M, D4(0, l, -0.1, 0.55), -0.1, 0.55, 0.008, { en: 4, kay: k, c: [0.7, 0.66, 0.6] }); iz(T, "bmNem", M, D4(0, l, E - 0.25, E), E, E - 0.25, 0.036, { en: 4, kay: k, c: [0.6, 0.55, 0.5] });
      // saçak: tahta alınlık ve altı
      kutu("bmBoya", M, l / 2, E, l + 2 * SA, 0.13, SA - 0.05, SA, AH); dq("bmBoya", [M(-SA, E, SA), M(l + SA, E, SA), M(l, E, 0), M(0, E, 0)], kar(AH, 0.6), M(l / 2, -20, 0)); for (let u = 0.2; u < l; u += cep ? 1.4 : 0.7) kutu("bmBoya", M, u, E - 0.09, 0.07, 0.09, 0, SA - 0.06, kar(AH, 0.8));
    });
    kirmaCati(S, o, "bm", [-A0, A0, B1, B0], SK, YK, [-MA, MA], MB, KI, { arka: true });
    // önde alçak seki
    const M = YZ[0][0]; kutu("bmTas", M, L2 - 2, -0.3, 11.5, 0.42, 0, 0.42, renk("#b8b0a4")); kutu("bmTas", M, L2 + 8, -0.3, 7.6, 0.34, 0, 0.36, renk("#a89a90"));
  }
  function kasnaklar() {
    for (const [ma, R, hs, ht] of KS) {
      const n = 10, z = (q, i, h) => { const f = (i / n) * 2 * PI + 0.08; return V(ma + q * Math.sin(f), MB + q * Math.cos(f), h); }, w = 2 * R * Math.sin(PI / n), SC = renk("#2c2829");
      for (let i = 0; i < n; i++) {
        const F = (u, h, d) => { const p = z(R, i, h), q = z(R, i + 1, h), x = z(R + d, i, h), y = z(R + d, i + 1, h), t = u / w; return [lr(x[0], y[0], t), lr(x[1], y[1], t), p[2] + 0 * q[2]]; }, bak = F(w / 2, 5, 9), us = r() * 3;
        dq("bmSiva", [F(0, SK + 0.3, 0), F(w, SK + 0.3, 0), F(w, hs, 0), F(0, hs, 0)], ton(AK, 0.02), bak, [[us, 1.4], [us + w / 3, 1.4], [us + w / 3, hs / 3], [us, hs / 3]]);
        iz(T, "bmNem", F, D4(0, w, hs - 0.5, hs), hs, hs - 0.5, 0.006, { en: 4, kay: i, c: [0.75, 0.73, 0.7] });
        // etekte sac kaplama: çatıyı izler
        const m = 4; for (let k = 0; k < m; k++) { const K = (t, e, dh) => { const f = lr(i, i + 1, t) / n * 2 * PI + 0.08, c = Math.cos(PI / n) / Math.cos((t - 0.5) * 2 * PI / n), q = R * c + e, a = ma + q * Math.sin(f), b = MB + q * Math.cos(f); return V(a, b, cH(a, b) + dh); }, a = k / m, b = (k + 1) / m, C = renk("#d9dedf"); dq("bmSiva", [K(a, 0.2, 0.13), K(b, 0.2, 0.13), K(b, 0.015, 0.34), K(a, 0.015, 0.34)], C, bak); dq("bmSiva", [K(a, 0.2, 0), K(b, 0.2, 0), K(b, 0.2, 0.13), K(a, 0.2, 0.13)], kar(C, 0.8), bak); }
        // saçak: koyu ince tabla, üstünde ak külah
        const e = 0.3, y = V(ma, MB, 99), q = (Q, j, h) => z(Q, j, h); dq("bmBoya", [q(R + e, i, hs), q(R + e, i + 1, hs), q(R - 0.05, i + 1, hs - 0.02), q(R - 0.05, i, hs - 0.02)], SC, V(ma, MB, -20)); dq("bmBoya", [q(R + e, i, hs), q(R + e, i + 1, hs), q(R + e, i + 1, hs + 0.1), q(R + e, i, hs + 0.1)], SC, bak); dq("bmSiva", [q(R + e + 0.02, i, hs + 0.1), q(R + e + 0.02, i + 1, hs + 0.1), q(R + e + 0.02, i + 1, hs + 0.15), q(R + e + 0.02, i, hs + 0.15)], AK, bak);
        const PF = [[R + e + 0.02, hs + 0.15], [R - 0.12, hs + 0.42], [0.03, ht]]; for (let k = 1; k < 3; k++) { const [r0, h0] = PF[k - 1], [r1, h1] = PF[k], l = Math.hypot(r1 - r0, h1 - h0), w0 = w * (r0 / R), w1 = w * (r1 / R); dq("bmSiva", [q(r0, i, h0), q(r0, i + 1, h0), q(r1, i + 1, h1), q(r1, i, h1)], ton(AK, 0.015), y, [[us - w0 / 6, 0], [us + w0 / 6, 0], [us + w1 / 6, l / 3], [us - w1 / 6, l / 3]]); }
      }
      // alem: üst üste topuzlar ve hilâl
      const s = R > 2 ? 1 : 0.72, c = P(ma, MB), al = renk("#4a3440"), t = g + ht - 0.06, pr = [[0.1, 0], [0.13, 0.05], [0.05, 0.12], [0.04, 0.2], [0.13, 0.28], [0.14, 0.34], [0.05, 0.43], [0.035, 0.52], [0.1, 0.6], [0.1, 0.66], [0.035, 0.74], [0.03, 0.84], [0.07, 0.9], [0.07, 0.95], [0.02, 1.02], [0.015, 1.14]]; S.torna("bmMet", c, pr.map(([q, h]) => [q * s, t + h * s]), cep ? 8 : 14, al);
      const hq = (f) => V(ma + Math.sin(f) * 0.13 * s, MB, ht + (1.24 - Math.cos(f) * 0.13) * s); for (let i = 1; i <= 20; i++) { const f0 = lr(-2.55, 2.55, (i - 1) / 20), f1 = lr(-2.55, 2.55, i / 20); cubuk(S, "bmMet", hq(f0), hq(f1), 0.018 * s * (1.2 - Math.abs(i - 10) / 11), al, 5); }
    }
  }
  // Arkada görünen minare: kesme taş gövde, koyu ahşap şerefe, kırmızı kahve külah
  function minare() {
    const m = [-7, -16.4], c = P(...m), n = cep ? 16 : 32, KH = renk("#46302e"), z = (R, f, h) => V(m[0] + R * Math.sin(f), m[1] + R * Math.cos(f), h), kab = (ad, R0, h0, R1, h1, ck, uv) => { for (let i = 0; i < n; i++) { const f = (i / n) * 2 * PI, e = ((i + 1) / n) * 2 * PI; dq(ad, [z(R0, f, h0), z(R0, e, h0), z(R1, e, h1), z(R1, f, h1)], ck, z(9, (f + e) / 2, h0 + (R0 > R1 ? 6 : -6) * (Math.abs(R0 - R1) > 0.4 ? 1 : 0)), uv && [[(i / n) * uv, h0 / 4.2], [((i + 1) / n) * uv, h0 / 4.2], [((i + 1) / n) * uv, h1 / 4.2], [(i / n) * uv, h1 / 4.2]]); } };
    kab("bmKesme", 1.16, -1, 1.12, 12, renk("#eeece6"), 2); kab("bmBoya", 1.16, 12, 1.2, 12.35, renk("#8a2f2c")); for (let i = 0; i < 5; i++) { const R = 1.2 + i * 0.16, h = 12.35 + i * 0.32; kab("bmBoya", R, h, R + 0.12, h + 0.24, kar(KH, 0.85 + (i % 2) * 0.3)); kab("bmBoya", R + 0.12, h + 0.24, R + 0.16, h + 0.32, kar(KH, 0.6)); }
    kab("bmBoya", 1.95, 13.95, 1.95, 14.12, KH); kab("bmTas", 1.95, 14.12, 1.0, 14.13, renk("#a8a49c")); for (let i = 0; i < (cep ? 24 : 60); i++) { const f = (i / (cep ? 24 : 60)) * 2 * PI; cubuk(S, "bmBoya", z(1.9, f, 14.1), z(1.9, f, 15.25), 0.028, KH, 4); } kab("bmBoya", 1.96, 15.2, 1.96, 15.32, KH);
    kab("bmKesme", 1.06, 14.1, 1.03, 19.3, renk("#eeece6"), 2); kab("bmBoya", 1.03, 19.3, 1.14, 19.45, KH); kab("bmBoya", 1.14, 19.45, 0.03, 24.3, renk("#5a2220")); S.torna("bmMet", c, [[0.05, g + 24.2], [0.12, g + 24.4], [0.04, g + 24.55], [0.09, g + 24.7], [0.02, g + 24.9], [0.01, g + 25.3]], 8, renk("#8a7a40"));
  }
  function bahce() {
    // genç ladin: katlı ince dallar
    { const [a, b] = [-1.55, 1.7], H = 4.1, GV = renk("#5b4634"); cubuk(S, "bmYap", V(a, b, -0.1), V(a, b, H), 0.045, GV, 6); const kat = cep ? 12 : 26; for (let k = 0; k < kat; k++) { const t = k / kat, h = 0.35 + t * (H - 0.4), R = 1.25 * (1 - t) ** 0.8 + 0.08, m = 7 - ((t * 3) | 0), f0 = r() * 6; for (let i = 0; i < m; i++) { const f = f0 + (i / m) * 2 * PI + (r() - 0.5) * 0.4, l = R * (0.75 + r() * 0.4), u = [Math.sin(f), Math.cos(f)], p = (s) => [a + u[0] * l * s, b + u[1] * l * s, h + l * (0.12 * s - 0.28 * s * s + 0.16 * s * s * s)]; cubuk(S, "bmYap", V(...p(0)), V(...p(1)), 0.009, GV, 4); for (let q = 0; q < 3; q++) yaprakKume(S, "bmYap", V, p(0.4 + q * 0.28), 0.15, 0.07, cep ? 12 : 26, LA, 0.075, r, {}); } } yaprakKume(S, "bmYap", V, [a, b, H], 0.06, 0.16, 30, LA, 0.06, r, {}); }
    // seyrek fidan
    { const [a, b] = [6.05, 1.4]; for (let i = 0; i < 5; i++) { const f = i * 1.3, u = [a + Math.sin(f) * 0.42, b + Math.cos(f) * 0.42, 1 + r() * 0.75]; cubuk(S, "bmYap", V(a, b, 0.05 + i * 0.05), V(...u), 0.013, renk("#5b4634"), 5); yaprakKume(S, "bmYap", V, u, 0.24, 0.3, 130, YE, 0.075, r, {}); } }
    // bank: ahşap oturak, demir ayak
    { const M = (u, h, d) => V(10.45 + u, 1.0 + d, h), A = renk("#b5642f"), D_ = renk("#2f2c2c"); for (const d of [0.02, 0.15, 0.28]) kutu("bmBoya", M, 0.8, 0.4, 1.6, 0.035, d, d + 0.1, ton(A)); for (const h of [0.55, 0.7]) kutu("bmBoya", M, 0.8, h, 1.6, 0.1, -0.05, -0.015, ton(A)); for (const u of [0.18, 1.42]) { kutu("bmMet", M, u, -0.05, 0.045, 0.46, 0.02, 0.07, D_); kutu("bmMet", M, u, -0.05, 0.045, 0.46, 0.32, 0.37, D_); kutu("bmMet", M, u, 0.36, 0.045, 0.045, -0.02, 0.4, D_); kutu("bmMet", M, u, 0.38, 0.045, 0.44, -0.075, -0.05, D_); } }
    for (const [a, b, R, n] of [[7.4, 6.6, 0.55, 5], [8.6, 7.2, 0.6, 5], [3.4, 9.2, 0.4, 4], [9.3, 2.4, 0.5, 4], [-4.6, 7.6, 0.4, 3]]) for (let i = 0; i < n; i++) yaprakKume(S, "bmYap", V, [a + (r() - 0.5) * R * 1.8, b + (r() - 0.5) * R * 1.8, 0.3 + r() * 0.35], 0.34, 0.34, 170, YE, 0.09, r, {});
    for (let i = 0; i < (cep ? 120 : 420); i++) { const a = lr(-12, 13, r()), b = 0.6 + r() ** 1.3 * 10; seritOt(S, "bmYap", V, [a, b, -0.03], 0.12 + r() * 0.2, 6, YE, r, { w: 0.006, yat: 0.8, m: 3 }); }
  }
  o.yap = () => { const bos = (x, y) => { const [a, b] = ab(x, y); return Math.abs(a) < 13 && b > -9 && b < 12; }; aralikAc(S, o, (x, y) => bos(x, y) || Math.hypot(ab(x, y)[0] + 7, ab(x, y)[1] + 16.4) < 2.4); bosalt(S, o, [[-13, 13, -8.5, 3]]); ayikla(S, o, (x, y) => !bos(x, y)); yolBosalt(S, (x, y) => { const [a, b] = ab(x, y); return Math.abs(a) < 13 && b > -8.5 && b < 3; }); govde(); kasnaklar(); minare(); bahce(); };
  return o;
}
