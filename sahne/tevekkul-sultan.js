// TEVEKKÜL SULTAN TÜRBESİ (Silifke): dört yanı sivri kemerle açılan kare taş gövde, üstünde aşı sarısı sıvalı büyük kubbe.
// Dayanak: Canercangul'un Commons'taki tek fotoğrafı ve haritadaki iz. Kamera iki yüze göre çözüldü (2-5 piksel sapma).
// Yön: fotoğrafın çekildiği saatteki güneş, haritadaki izin köşesi ve önünden geçen yol birbirini tutuyor. Tahminler: görünmeyen iki yüz, kubbenin içi, arkadaki binalar (yalnız kütle).
// Yerel eksen: yola bakan köşe (0, 0); a sağa, b yola doğru; gövde a 0..6,61, b 0..-6,61; h yukarı (0 = avlu).
import { cubuk } from "./hudayi.js";
import { kar, PI, aralikAc } from "./cimcime-ortak.js";
import { eksen, sahneO, takimla, bosalt } from "./sahabe-ortak.js";
import { D4 } from "./vezir-ortak.js";
import { ayikla } from "./fatma-hanim-ortak.js";
import { isle } from "./foto.js";
import { doku, tuval, rasgele } from "./dokular.js";
import { Mt, T_ } from "./bursevi-hayrani-doku.js";
import { renk } from "./yapi.js";
import { bcMalzeme, iz, molozT, plakaT, yolBosalt, yaprakKume, seritOt, dqYap, inceTas, yapiYuz } from "./bulut-c-ortak.js";

const AZ = 24.5, W = 6.61, H = 3.6, KA = 1.15, YO = -0.86, DV = [-3.41, 7.2, 4];
// kemerin yarım eni (h'ye göre): fotoğrafta iki yüzde de aynı basık sivri eğri
const KE = [[0, 2.03], [0.4, 2.03], [0.8, 1.97], [1.2, 1.8], [1.5, 1.57], [1.72, 1.34], [1.92, 1.1], [2.1, 0.84], [2.26, 0.57], [2.4, 0.27], [2.48, 0]];
// Sıvalı kubbe: aşı sarısı, ince çatlak ağı, koyu akıntılar
const kubbeT = () => { const n = 2048, [c, x] = tuval(n, n / 2), r = rasgele(1331), h = n / 2; x.fillStyle = "#e0cfb0"; x.fillRect(0, 0, n, h); for (let i = 0; i < 240; i++) { const s = 40 + r() * 170, X = r() * n, Y = r() * h, q = x.createRadialGradient(X, Y, 0, X, Y, s), k = r() < 0.5 ? "206,170,120" : "246,226,190"; q.addColorStop(0, `rgba(${k},${0.12 + r() * 0.2})`); q.addColorStop(1, `rgba(${k},0)`); x.fillStyle = q; x.fillRect(X - s, Y - s, 2 * s, 2 * s); } for (let i = 0; i < 14000; i++) { x.fillStyle = r() < 0.5 ? `rgba(140,104,62,${r() * 0.2})` : `rgba(255,240,212,${r() * 0.25})`; x.fillRect(r() * n, r() * h, 1 + r() * 3, 1 + r() * 3); }
  for (let i = 0; i < 260; i++) { let X = r() * n, Y = r() * h, f = r() * 6.28; x.strokeStyle = `rgba(110,82,50,${0.18 + r() * 0.3})`; x.lineWidth = 0.7 + r() * 1.3; x.beginPath(); x.moveTo(X, Y); const m = 4 + ((r() * 9) | 0); for (let j = 0; j < m; j++) { f += (r() - 0.5) * 1.5; X += Math.cos(f) * (10 + r() * 26); Y += Math.sin(f) * (10 + r() * 26); x.lineTo(X, Y); } x.stroke(); } return c; };
const malzeme = (cep) => bcMalzeme("tkc", cep, 1330, { mermer: {}, ek: (Y) => { const P = (c, uv, g, k, o = {}) => isle(Mt({ map: doku(Y(c), { tam: true }), roughness: 0.95, ...o }), "puruzlu", { uv, guc: g, kabart: k, doy: 0.02, dik: false }), kub = Mt({ map: doku(kubbeT(), { tam: true }), roughness: 0.95 }), ml = molozT(1332, 5.2, 1.04, 2560, 512, 0.29, 0.25, ["#e9ddc2", "#dccdab", "#f3ead4", "#d0bd96", "#e0cfa8"], { harc: "#7d6d52", pay: 0.03, tugla: 0 }); return {
  tkcOyuk: P(inceTas(1333, 0.55), [1, 1], 0.7, 2.4), tkcDuz: P(inceTas(1334, 0.35), [1.1, 1.1], 0.4, 1.2), tkcHarc: Mt({ roughness: 1 }), tkcKub: kub, tkcMol: Mt({ map: doku(Y(ml), { tam: true }), roughness: 0.95 }), tkcYer: P(plakaT(1335, [[176, 168, 152], [164, 156, 141], [186, 178, 163]], { m: 3.2, sira: 0.4, en: [0.4, 0.8], derz: "#8a8272", oyn: 0.08 }), [3.2, 3.2], 0.4, 0.8), tkcSiva: Mt({ roughness: 0.95 }), tkcBoya: Mt({ roughness: 0.6 }), tkcMet: Mt({ roughness: 0.55, metalness: 0.35 }), tkcBeton: Mt({ roughness: 0.95 }), tkcYap: Mt({ roughness: 0.9, side: 2 }) }; } });
const AC = T_(["#f3e9d3", "#ecdfc6", "#f5efe0", "#e3d6bb", "#eddec0"]), GR = T_(["#eadec4", "#dfd1b7", "#f0e6d2", "#d4c5ab", "#e5d4b8", "#f4ebdb"]), IC = T_(["#c9b087", "#bba178", "#d1bb97", "#b19771", "#c4a880"]), KY = T_(["#cdb894", "#d8c39c"]), YE = T_(["#4f6b30", "#618040", "#3f5828"]);

export function tevekkulSultan(S) {
  const X = eksen(S, [9.5, 1.2], AZ, [W / 2, W / 2], 0.3), { P, ab, W: V, g } = X, cep = !!S.cep, lr = (a, b, t) => a + (b - a) * t, OR = W / 2;
  const avlu = (a, b, p = 0) => a > DV[0] - p && a < DV[1] + p && b < DV[2] + p && b > -7.6 - p;
  const o = sahneO(S, X, {
    yari: 6, tepe: 7.1, vakit: "sabah", icMalzeme: () => malzeme(cep), icKat: g, merkez: P(OR, -OR), hedefKay: [0, 0], bakisAyar: { u: -0.56, e: -0.005, d: 18.5, dik: { s: -0.56, e: 0.02, d: 24 } }, yayDar: [-5, 5], yama: { m: P(OR, 1), y: 13 },
    yer: (x, y, h) => { const [a, b] = ab(x, y); if (avlu(a, b, -1.5)) return g - 0.06; const q = Math.max(Math.hypot(a - 2, b + 1) - 19, 0) / 12, t = Math.min(1, q); return lr(g + YO - 0.02, h, t * t * (3 - 2 * t)); },
    serbest: (x, y) => { const [a, b] = ab(x, y); if (a > -0.2 && a < W + 0.2 && b < 0.2 && b > -W - 0.2) { const ka = Math.abs(a - OR) < 1.7, kb = Math.abs(b + OR) < 1.7; return (a > KA + 0.2 && a < W - KA - 0.2 && b < -KA - 0.2 && b > -W + KA + 0.2) || ka || kb; } return avlu(a, b, 0.3) && !avlu(a, b, -1.7) ? false : undefined; },
    dolu: [], sil: (z) => { const m = z.m || [99, 99], [a, b] = ab(...m); return Math.hypot(...m) < 7 || (Math.abs(a - 3) < 12 && b < 3 && b > -34); }, alan: [], agac: [], yuru: [...P(-6, 9), ...P(9, 8)]
  });
  o.alttan = 1; o.insan = () => [];
  o.ziyaret = () => [
    { yol: [V(-8, 11, 0.75), V(-6.6, 9, 0.75)], bak: V(OR, -OR, 3), ad: "Tevekkül Sultan Türbesi", yazi: "Kare gövdenin yüzleri geniş, basık sivri kemerlerle açılır; üstünü aşı sarısı sıvalı büyük bir kubbe örter. Hayatı hakkında güvenilir bilgi bulunamadı. Fotoğraf yola bakan iki yüzü gösterir; öteki ikisi benzer sayılıp sade çizildi." },
    { yol: [V(3.2, 3.4, 1.6), V(3.3, 2.2, 1.6)], bak: V(OR, -2, 1.4), ad: "Kemerler", yazi: "Kemerler kaba yonu taşlardan örülmüştür; dışı güneşte ağarmış, içi sıcak sarı kalmıştır. Karşılıklı açıklıklardan arka taraf görünür." },
    { yol: [V(OR + 0.4, 1.4, 1.6), V(OR + 0.5, 0.3, 1.6)], bak: V(3.1, -2.6, 0.95), ad: "İçerisi", yazi: "Fotoğrafta içeride dikili, açık renkli bir taş seçiliyor. Yazısı ve çevresi okunmadığı için sade bırakıldı, başka kabir çizilmedi. Kubbenin içi yaklaşıktır. Bir Fâtiha okunur." }
  ];
  takimla(S, "tkc", o, GR, renk("#a79e8c"), 1330); const { r, T_: T } = o, { pano, kutu } = T, dq = dqYap(S), ton = (c, k = 0.06) => kar(c, 1 - k + r() * 2 * k), HR = renk("#a58f6a");
  const YUZ = [(u, h, d) => V(u, d, h), (u, h, d) => V(-d, u - W, h), (u, h, d) => V(W - u, -W - d, h), (u, h, d) => V(W + d, -u, h)]; // yola bakan sağ yüz, sol yüz, arka, yan
  const YO2 = [...KE.map(([h, w]) => [OR - w, h]), ...KE.slice(0, -1).reverse().map(([h, w]) => [OR + w, h])], en = (h) => { for (let i = 1; i < KE.length; i++) if (h <= KE[i][0]) return lr(KE[i - 1][1], KE[i][1], (h - KE[i - 1][0]) / (KE[i][0] - KE[i - 1][0])); return 0; };
  // kaba yonu sıra: her taş ayrı boyda, kenarları kırık, derzi içerlek; ara sıra iki alçak taş üst üste
  function kaba(M, bak, sol, sag, SS, K, en = [0.3, 0.72]) {
    for (let i = 1; i < SS.length; i++) { const h0 = SS[i - 1], h1 = SS[i], a0 = Math.min(sol(h0), sol(h1)), a1 = Math.max(sag(h0), sag(h1)); if (a1 - a0 < 0.04 || h1 - h0 < 0.03) continue; for (let j = 0; j < 3; j++) { const p = lr(h0, h1, j / 3), q = lr(h0, h1, (j + 1) / 3), L = [sol(p), sag(p), sag(q), sol(q)]; if (L[1] > L[0] || L[2] > L[3]) dq("tkcHarc", [M(L[0], p, -0.018), M(Math.max(L[0], L[1]), p, -0.018), M(Math.max(L[3], L[2]), q, -0.018), M(L[3], q, -0.018)], ton(HR), bak, [[L[0], p], [L[1], p], [L[2], q], [L[3], q]]); }
      const tas = (x0, x1, p, q) => { const c = ton(T.sec(K(x0, p)), 0.055), d = -0.004 + r() * 0.02, z = 0.01 + r() * 0.01, jt = () => (r() - 0.5) * 0.022, m = cep ? 2 : 4, us = r() * 7, vs = r() * 7, A = [], B = []; for (let k = 0; k <= m; k++) { const t = k / m; A.push([lr(x0 + z, x1 - z, t), p + z + jt()]); B.push([lr(x0 + z, x1 - z, t) + (k % m ? 0 : jt()), q - z + jt()]); } const kis = ([u, h]) => [Math.min(sag(h), Math.max(sol(h), u)), h], uv = ([u, h]) => [u + us, h + vs]; for (let k = 0; k < m; k++) { const Q = [A[k], A[k + 1], B[k + 1], B[k]].map(kis); if (Q[1][0] - Q[0][0] < 0.004 && Q[2][0] - Q[3][0] < 0.004) continue; const kk = 1 + (r() - 0.5) * 0.07; dq("tkcOyuk", Q.map((v) => M(...v, d)), kar(c, kk), bak, Q.map(uv)); dq("tkcOyuk", [M(...Q[3], d), M(...Q[2], d), M(...Q[2], -0.02), M(...Q[3], -0.02)], kar(c, 0.95), M(Q[2][0], Q[2][1] + 9, 0)); dq("tkcOyuk", [M(...Q[0], d), M(...Q[1], d), M(...Q[1], -0.02), M(...Q[0], -0.02)], kar(c, 0.6), M(Q[0][0], Q[0][1] - 9, 0)); } };
      let x = a0 - r() * 0.2; while (x < a1 - 0.02) { let w = en[0] + r() * (en[1] - en[0]); if (r() < 0.12) w *= 0.45; let y = x + w; if (a1 - y < 0.16) y = a1; const X0 = Math.max(a0, x); if (y > X0 + 0.03) { if (h1 - h0 > 0.36 && r() < 0.16) { const o_ = lr(h0, h1, 0.4 + r() * 0.2); tas(X0, y, h0, o_); tas(X0, y, o_, h1); } else tas(X0, y, h0 + (r() < 0.15 ? 0.02 : 0), h1 + (r() < 0.12 ? 0.02 : 0)); } x = y; } }
  }
  function yuzler() {
    YUZ.forEach((M, k) => {
      const bak = M(OR, 2, 40), SS = k % 2 ? [-0.1, 0.42, 0.95, 1.42, 1.78, 2.2, 2.6, 2.98, 3.26, H] : [-0.1, 0.3, 0.68, 1.12, 1.64, 2.08, 2.5, 2.92, 3.22, H], K = (u, h) => (k === 1 ? AC : r() < 0.13 ? KY : GR), Lk = 0.42;
      // kemer taşlarının dış çizgisi: iç eğriden dışa kaydırılmış
      const kal = YO2.map((q, i) => { const p0 = YO2[Math.max(0, i - 1)], p1 = YO2[Math.min(YO2.length - 1, i + 1)], w = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]), n = [-(p1[1] - p0[1]) / w, (p1[0] - p0[0]) / w]; return i === KE.length - 1 ? [q[0], q[1] + Lk * 1.12] : [q[0] + n[0] * Lk, q[1] + Math.max(0, n[1]) * Lk]; });
      const dis = (h) => { let a = OR; for (let i = 1; i < KE.length; i++) { const [p, q] = [kal[i - 1], kal[i]]; if (h >= p[1] - 1e-6 && h <= q[1] + 1e-6 && q[1] > p[1]) return OR - lr(p[0], q[0], (h - p[1]) / (q[1] - p[1])); } return h < 0.3 ? OR - kal[0][0] : h > kal[KE.length - 1][1] ? 0 : OR - a; };
      const tp = kal[KE.length - 1][1], S1 = SS.filter((h) => h < tp - 0.05).concat([tp]), S2 = [tp, ...SS.filter((h) => h > tp + 0.05)];
      kaba(M, bak, () => 0, (h) => OR - dis(h), S1, K); kaba(M, bak, (h) => OR + dis(h), () => W, S1, K); kaba(M, bak, () => 0, () => W, S2, K);
      // kemer taşları: tek tek, boyları düzensiz
      const uz = []; let s = 0; for (let i = 0; i < YO2.length; i++) { if (i) s += Math.hypot(YO2[i][0] - YO2[i - 1][0], YO2[i][1] - YO2[i - 1][1]); uz.push(s); } const nokta = (L, t) => { let i = 1; while (i < uz.length - 1 && uz[i] < t) i++; const f = Math.max(0, Math.min(1, (t - uz[i - 1]) / (uz[i] - uz[i - 1]))); return [lr(L[i - 1][0], L[i][0], f), lr(L[i - 1][1], L[i][1], f)]; };
      for (let t = 0; t < s - 0.01; ) { const w = 0.2 + r() * 0.16, e = Math.min(s, t + w > s - 0.12 ? s : t + w), c = ton(T.sec(K(0, 1))), d = 0.006 + r() * 0.014, ka = r() < 0.12 ? 1.12 : 0.9 + r() * 0.1, m = cep ? 1 : 3; for (let i = 0; i < m; i++) { const p = lr(t + 0.006, e - 0.006, i / m), q = lr(t + 0.006, e - 0.006, (i + 1) / m), A = nokta(YO2, p), B = nokta(YO2, q), C = nokta(kal, p), D = nokta(kal, q), uzat = (x, y) => [lr(x[0], y[0], ka), lr(x[1], y[1], ka)], C2 = uzat(A, C), D2 = uzat(B, D); dq("tkcOyuk", [M(...A, d), M(...B, d), M(...D2, d), M(...C2, d)], c, bak, [[p, 0], [q, 0], [q, 0.42], [p, 0.42]]); }
        const A = nokta(YO2, t), B = nokta(YO2, e), C = nokta(kal, t), D = nokta(kal, e); dq("tkcHarc", [M(...A, -0.004), M(...B, -0.004), M(...D, -0.004), M(...C, -0.004)], HR, bak);
        t = e; }
      // kemerin karnı: içi sarı kalmış taş
      for (let i = 1; i < YO2.length; i++) { const p = YO2[i - 1], q = YO2[i], w = uz[i] - uz[i - 1]; for (let j = 0; j < 3; j++) { const d0 = -KA * j / 3, d1 = -KA * (j + 1) / 3; dq("tkcOyuk", [M(...p, d0 + (j ? 0 : 0.012)), M(...q, d0 + (j ? 0 : 0.012)), M(...q, d1), M(...p, d1)], ton(T.sec(IC), 0.08), M(OR, 0.9, (d0 + d1) / 2), [[uz[i - 1], -d0], [uz[i - 1] + w, -d0], [uz[i - 1] + w, -d1], [uz[i - 1], -d1]]); } }
      // iç yüz
      const ic = -KA, bi = M(OR, 1.5, -OR), HS = [...KE.map((q) => q[0]), 2.8, 3.3]; for (let i = 0; i < HS.length - 1; i++) { const h0 = HS[i], h1 = HS[i + 1], w0 = h0 < 2.48 ? en(h0) : 0, w1 = h1 < 2.48 ? en(h1) : 0; for (const y of [-1, 1]) dq("tkcOyuk", [M(OR + y * w0, h0, ic), M(OR + y * (OR - KA), h0, ic), M(OR + y * (OR - KA), h1, ic), M(OR + y * w1, h1, ic)], ton(T.sec(IC), 0.06), bi, [[w0, h0], [2.2, h0], [2.2, h1], [w1, h1]]); }
      iz(T, "tkcNem", M, D4(0, OR - 2.03, -0.05, 0.9), -0.05, 0.9, 0.014, { en: 4, kay: k, c: [0.95, 0.9, 0.8] }); iz(T, "tkcNem", M, D4(OR + 2.03, W, -0.05, 0.9), -0.05, 0.9, 0.014, { en: 4, kay: k + 2, c: [0.95, 0.9, 0.8] });
    });
    // üst düzlük, saçakta hafif taşkın harç
    dq("tkcDuz", [V(0, 0, H), V(W, 0, H), V(W, -W, H), V(0, -W, H)], ton(AC[1]), V(OR, -OR, 40), [[0, 0], [W, 0], [W, W], [0, W]]);
    YUZ.forEach((M) => { const n = cep ? 6 : 22; for (let i = 0; i < n; i++) { const w = W / n, e = 0.03 + r() * 0.035; dq("tkcSiva", [M(i * w, H - 0.012 - r() * 0.02, 0.012), M((i + 1) * w, H - 0.012, 0.012), M((i + 1) * w, H + e, -0.03), M(i * w, H + e, -0.03)], renk("#e2cfa9"), M(OR, 4, 20)); dq("tkcSiva", [M(i * w, H + e, -0.03), M((i + 1) * w, H + e, -0.03), M((i + 1) * w, H + 0.02, -0.5), M(i * w, H + 0.02, -0.5)], renk("#d9c193"), M(OR, 40, 0)); } });
    // kubbe
    const PF = [[3.22, 3.56], [3.2, 3.9], [3.1, 4.4], [2.92, 4.85], [2.68, 5.24], [2.36, 5.64], [1.98, 6], [1.55, 6.36], [1.08, 6.68], [0.6, 6.92], [0.24, 7.04], [0.001, 7.08]], N = cep ? 28 : 72, c = [OR, -OR], KB = renk("#f3e2c0"); let s = 0;
    for (let i = 1; i < PF.length; i++) { const [r0, h0] = PF[i - 1], [r1, h1] = PF[i], w = Math.hypot(r1 - r0, h1 - h0); for (let j = 0; j < N; j++) { const f = (j / N) * 2 * PI, e = ((j + 1) / N) * 2 * PI, z = (R, f_, h) => V(c[0] + R * Math.sin(f_), c[1] + R * Math.cos(f_), h); S.b("tkcKub").dort(z(r0, e, h0), z(r0, f, h0), z(r1, f, h1), z(r1, e, h1), [((j + 1) / N) * 2, s / 9, (j / N) * 2, s / 9, (j / N) * 2, (s + w) / 9, ((j + 1) / N) * 2, (s + w) / 9], KB); } s += w; }
    // kubbenin içi: yaklaşık, sade sıva
    const R0 = OR - KA; for (let i = 0; i < 9; i++) { const q0 = (i / 9) * PI / 2, q1 = ((i + 1) / 9) * PI / 2; for (let j = 0; j < (cep ? 20 : 40); j++) { const m = cep ? 20 : 40, f = (j / m) * 2 * PI, e = ((j + 1) / m) * 2 * PI, R = (q) => R0 * 1.03 * Math.cos(q), z = (q, f_) => { const h = 3.28 + Math.sin(q) * 2.6, k = i === 0 && q === q0 ? 1 : 0, ks = k ? Math.min(1 / Math.max(Math.abs(Math.sin(f_)), Math.abs(Math.cos(f_))), 1.4142) : 1; return V(c[0] + R(q) * ks * Math.sin(f_), c[1] + R(q) * ks * Math.cos(f_), h); }; dq("tkcSiva", [z(q0, f), z(q0, e), z(q1, e), z(q1, f)], kar(renk("#c9ab78"), 0.9), V(c[0], c[1], 2)); } }
    // içerideki dikili taş
    { const M = (u, h, d) => V(3.17 + u, -2.2 + d, h), L = [[-0.17, 0], [0.17, 0], [0.19, 0.62], [0.17, 0.76], [0.1, 0.9], [0, 0.96], [-0.1, 0.9], [-0.17, 0.76], [-0.19, 0.62]], C = renk("#d8cdb8"); pano("tkcDuz", M, L, 0.05, C, (u, h) => [u, h]); pano("tkcDuz", (u, h, d) => M(-u, h, -d), L, 0.05, C, (u, h) => [u, h]); for (let i = 0; i < L.length; i++) { const p = L[i], q = L[(i + 1) % L.length]; dq("tkcDuz", [M(...p, 0.05), M(...q, 0.05), M(...q, -0.05), M(...p, -0.05)], kar(C, 0.85), M((p[0] + q[0]) * 5, (p[1] + q[1] - 1) * 5, 0)); } }
  }
  function avluYap() {
    const z = (ad, L, h, c, uv = L) => dq(ad, L.map((q) => V(...q, h)), c, V(2, 0, h + 30), uv);
    z("tkcYer", [[DV[0], -7.5], [DV[1], -7.5], [DV[1], DV[2]], [DV[0], DV[2]]], 0, [1, 1, 1]);
    // moloz istinat duvarı ve taş harpuşta
    const DU = [[(u, h, d) => V(DV[0] + u, DV[2] + d, h), DV[1] - DV[0]], [(u, h, d) => V(DV[0] - d, DV[2] - u, h), DV[2] + 7.5], [(u, h, d) => V(DV[1] + d, DV[2] - u, h), DV[2] + 7.5]];
    DU.forEach(([M, l], k) => { pano("tkcMol", M, D4(0, l, YO - 0.3, -0.24), 0, [1, 1, 1], (u, h) => [u / 5.2 + k * 0.3, h / 1.04]); iz(T, "tkcNem", M, D4(0, l, YO - 0.05, -0.3), YO - 0.05, -0.3, 0.006, { en: 4, kay: k, c: [0.8, 0.75, 0.68] }); for (let u = -0.08; u < l; ) { const w = Math.min(l - u, 0.5 + r() * 0.28); kutu("tkcOyuk", M, u + w / 2, -0.24, w - 0.012, 0.15 + r() * 0.012, -0.42, 0.08, ton(k ? AC[3] : T.sec(GR), 0.08)); u += w; } });
    // korkuluk: siyaha yakın gri profil, sık dikmeler
    const SG = renk("#33363d"), GRI = renk("#8b9094"); DU.slice(0, 2).forEach(([M, l], k) => { const D = -0.16, h0 = 0.03, h1 = 0.62, c0 = (a) => (k === 1 && a < 1.35 ? GRI : SG); for (let u = 0.04; u < l; u += 1.7) kutu("tkcMet", M, u, -0.1, 0.045, h1 + 0.1, D - 0.022, D + 0.022, c0(u)); const b = k ? [[0, 1.35, GRI], [1.35, l, SG]] : [[0, l, SG]]; for (const [p, q, c] of b) { for (const h of [h0, h1 - 0.03]) kutu("tkcMet", M, (p + q) / 2, h, q - p, 0.032, D - 0.018, D + 0.018, c); for (let u = p + 0.1; u < q; u += cep ? 0.24 : 0.115) kutu("tkcMet", M, u, h0 + 0.03, 0.013, h1 - h0 - 0.06, D - 0.007, D + 0.007, c); } });
    for (let i = 0; i < 26; i++) { const a = lr(DV[0], DV[1], r()); seritOt(S, "tkcYap", V, [a, DV[2] + 0.05, YO], 0.1 + r() * 0.16, 9, YE, r, { w: 0.005, yat: 0.8, m: 3 }); }
    // yol ve kaldırım
    z("tkcBeton", [[-16, DV[2] + 0.02], [17, DV[2] + 0.02], [17, 15], [-16, 15]], YO + 0.002, renk("#8b8a83")); z("tkcBeton", [[-16, -8], [DV[0] - 0.02, -8], [DV[0] - 0.02, DV[2] + 0.02], [-16, DV[2] + 0.02]], YO + 0.002, renk("#8a8680")); z("tkcYer", [[-7, DV[2] - 2.5], [DV[0] - 0.02, DV[2] - 2.5], [DV[0] - 0.02, -8], [-7, -8]], YO + 0.1, [1.1, 0.82, 0.7]);
  }
  // Arkadaki yapılar: yalnız fotoğrafta görülen kütleler ve pencere düzeni, tabelasız
  function komsu() {
    const KR = renk("#e6d6b2"), BE = renk("#c9b894"), CR = renk("#e9e8e2"), yz = (M, u0, u1, h0, h1, c, L) => yapiYuz(S, T, "tkc", M, u0, u1, h0, h1, { c, L, cer: CR, cam: [0.7, 0.75, 0.8], ad: "Siva", koyuCam: 0.4 }), dam = (a0, a1, b0, b1, h, c) => dq("tkcBeton", [V(a0, b0, h), V(a1, b0, h), V(a1, b1, h), V(a0, b1, h)], c, V((a0 + a1) / 2, (b0 + b1) / 2, 99));
    const ON = (b) => (u, h, d) => V(u, b + d, h), SAG = (a) => (u, h, d) => V(a + d, -u, h), SOL = (a) => (u, h, d) => V(a - d, u, h), t = YO - 0.4;
    // güneyde iki katlı uzun blok, arkasında yüksek kısım
    yz(ON(-7.6), 1.5, 12.5, t, 6.4, KR, [[9.05, 0.86, 1.25, 1.32, 3, 2], [6.2, 0.86, 1.25, 1.32, 3, 2], [3.4, 0.86, 1.25, 1.32, 3, 2], [11.65, 4.6, 1.8, 1.3, 3, 2], [8.6, 4.6, 1.8, 1.3, 3, 2], [5.4, 4.6, 1.8, 1.3, 3, 2], [2.6, 4.6, 1.2, 1.3, 2, 2]]); yz(ON(-9.5), 5.8, 18, 6.4, 9.6, BE, [[14.7, 7.6, 1.1, 0.95, 2, 1], [11, 7.9, 0.45, 0.6]]); yz(SOL(5.8), -14, -9.5, 6.4, 9.6, kar(BE, 0.92), []); dam(5.8, 18, -14, -9.5, 9.6, KR); dam(1.5, 18, -9.5, -7.6, 6.4, KR); yz(SOL(1.5), -14, -7.6, t, 6.4, kar(KR, 0.95), []);
    // batıdaki kanat: yan yüzü türbeye bakar
    const BT = (u, h, d) => V(12.5 - d, u, h); yz(BT, -7.6, 1.2, t, 6.5, KR, [[-4.85, 4.1, 1.7, 1.75, 3, 2], [-2.1, 4.1, 1.7, 1.75, 3, 2], [0.2, 4.1, 1.3, 1.75, 2, 2], [-4.8, 0.05, 1.5, 3, 3, 3], [-1.8, 0.05, 2, 2.2, 2, 1]]); yz(ON(1.2), 12.5, 18, t, 6.5, KR, [[15.2, 4.1, 2.2, 1.6, 4, 2], [15.2, 0.6, 2.8, 2.2, 3, 2]]); dam(12.5, 18, -9.5, 1.2, 6.5, KR); kutu("tkcSiva", BT, -3.2, 3.55, 8.8, 0.18, 0, 0.5, kar(KR, 0.9)); for (const [u, h] of [[-3.35, 2.4], [-1, 1.7]]) { kutu("tkcBoya", BT, u, h, 0.75, 0.5, 0.05, 0.32, renk("#dedcd4")); S.torna("tkcMet", P(12.5 - 0.33, u + 0.1), [[0.001, g + h + 0.1]], 4, CR); }
    // solda dört katlı yapı ve önündeki alçak dükkân, ortada balkonlu ev
    yz(ON(-13), -9, -0.8, t, 12, BE, [[-2.2, 7.9, 0.5, 0.75], [-2.2, 10.2, 0.5, 0.75], [-5.5, 7.6, 1.2, 1.3, 2, 1], [-5.5, 10.2, 1.2, 1.3, 2, 1]]); yz((u, h, d) => V(-0.8 + d, -u, h), 13, 20, t, 12, kar(BE, 0.9), [[14.2, 6.2, 0.9, 1.1, 1, 4]]); dam(-9, -0.8, -20, -13, 12, BE); yz(SOL(-9), -20, -13, t, 12, BE, []); yz(ON(-11.2), -9, -0.9, t, 2.6, KR, [[-7, 0, 2.6, 2.2, 3, 1], [-3.6, 0, 2.6, 2.2, 3, 1]]); dq("tkcBoya", [V(-9.2, -11.2, 2.75), V(-0.7, -11.2, 2.75), V(-0.7, -9.6, 2.25), V(-9.2, -9.6, 2.25)], renk("#cfc7a8"), V(-4, -9, 40)); kutu("tkcBoya", ON(-9.6), -4.95, 2.1, 8.5, 0.16, -0.03, 0, renk("#5d8f80"));
    yz(ON(-14), -0.8, 5.2, t, 6.2, KR, [[0.6, 0.2, 1.4, 2.2, 2, 1], [3.2, 0.2, 2.4, 2.2, 3, 1], [0.6, 3.6, 1.2, 1.9, 2, 1], [3.1, 3.6, 2.2, 1.9, 4, 3]]); dam(-0.8, 5.2, -20, -14, 6.2, KR); kutu("tkcSiva", ON(-14), 2.6, 3.2, 5.4, 0.2, 0, 1.4, KR); kutu("tkcSiva", ON(-14), 2.6, 5.9, 5.8, 0.9, 0, 1.5, renk("#e8e4d6")); kutu("tkcSiva", ON(-14), 5.05, 3.4, 0.3, 2.5, 1.1, 1.4, KR); for (let i = 0; i < 26; i++) kutu("tkcMet", ON(-14), 0.1 + i * 0.19, 3.4, 0.02, 0.85, 1.32, 1.34, renk("#6a655c")); kutu("tkcMet", ON(-14), 2.5, 4.24, 5, 0.04, 1.31, 1.35, renk("#6a655c"));
    for (let i = 0; i < 30; i++) yaprakKume(S, "tkcYap", V, [-8 + r() * 6, -10 + r() * 1.2, 0.1 + r() * 0.5], 0.4, 0.4, 60, YE, 0.08, r, {});
  }
  o.yap = () => { const bos = (x, y) => { const [a, b] = ab(x, y); return a > -13 && a < 18.5 && b > -21 && b < 15; }; aralikAc(S, o, bos); bosalt(S, o, [[-10, 18.5, -21, 5]]); ayikla(S, o, (x, y) => !bos(x, y)); yolBosalt(S, (x, y) => { const [a, b] = ab(x, y); return a > -13 && a < 18.5 && b > -21 && b < 4.5; }, { ot: 1 }); yuzler(); avluYap(); komsu();
    // Sokaktaki levha direği (levhanın arkası görünür, yazısı yoktur)
    { const p = P(4.6, 4.1), D = (h) => [p[0], p[1], g + h], c = P(4.6, 4.16), t = P(5.6, 4.16), u = [t[0] - c[0], t[1] - c[1]], L = Array.from({ length: 16 }, (_, i) => [c[0] + u[0] * 0.3 * Math.cos((i / 8) * Math.PI), c[1] + u[1] * 0.3 * Math.cos((i / 8) * Math.PI), g + 2.75 + 0.3 * Math.sin((i / 8) * Math.PI)]); cubuk(S, "tkcBoya", D(-0.1), D(3.0), 0.03, renk("#8f9294"), 8); const m = [c[0], c[1], g + 2.75]; for (let i = 0; i < 16; i++) S.b("tkcBoya").dort(m, L[i], L[(i + 1) % 16], m, [0, 0, 1, 0, 1, 1, 0, 1], renk("#9ea1a3")); } };
  return o;
}
